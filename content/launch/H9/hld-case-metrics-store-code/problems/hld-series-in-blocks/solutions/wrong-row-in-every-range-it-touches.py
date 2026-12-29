class Block:
    """One block of one series; a shrunk block has no list of points."""

    def __init__(self):
        self.count = 0
        self.sum = 0
        self.points = []        # pairs (time, value)


class Store:
    def __init__(self, size, most):
        self.size, self.most = size, most
        self.series = {}        # name -> {block number: Block}
        self.open_from = 0      # the first block that is not shrunk

    def add(self, name, at, value):
        number = at // self.size
        if number < self.open_from:
            return False
        if name not in self.series:
            if len(self.series) >= self.most:
                return False
            self.series[name] = {}
        block = self.series[name].setdefault(number, Block())
        block.count += 1
        block.sum += value
        block.points.append((at, value))
        return True

    def shrink(self, before):
        self.open_from = max(self.open_from, before // self.size)
        held = 0
        for blocks in self.series.values():
            for number, block in blocks.items():
                if number < self.open_from:
                    block.points = None
                    held += 1
                else:
                    held += len(block.points)
        return held

    def total(self, name, start, end):
        count = value = 0
        for number, block in self.series.get(name, {}).items():
            first = number * self.size
            if block.points is None:
                whole = first < end and start < first + self.size
            else:
                whole = start <= first and first + self.size <= end
            if whole:
                count += block.count
                value += block.sum
            elif block.points and first < end and start < first + self.size:
                for at, v in block.points:
                    if start <= at < end:
                        count += 1
                        value += v
        return (count, value)

    def alarm(self, name, limit, minutes, now):
        this = now // 60
        for minute in range(this - minutes, this):
            count, value = self.total(name, 60 * minute, 60 * minute + 60)
            if count == 0 or value <= limit * count:
                return False
        return True


# ---- The program around your class. ----
def main():
    q = int(input())
    store = Store(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        what, *w = input().split()
        numbers = [int(x) for x in (w if what == "shrink" else w[1:])]
        if what == "add":
            print("stored" if store.add(w[0], *numbers) else "refused")
        elif what == "shrink":
            print(store.shrink(*numbers))
        elif what == "total":
            print(*store.total(w[0], *numbers))
        else:
            print("ring" if store.alarm(w[0], *numbers) else "quiet")


main()
