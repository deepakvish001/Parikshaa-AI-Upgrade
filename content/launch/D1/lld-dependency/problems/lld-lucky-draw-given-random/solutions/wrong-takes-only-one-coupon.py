class RandomSource:
    def next(self, limit):
        raise NotImplementedError


class SeededSource(RandomSource):
    def __init__(self, seed):
        self._number = seed

    def next(self, limit):
        self._number = (self._number * 75 + 74) % 65537
        return self._number % limit


class LuckyDraw:
    def __init__(self, source):
        self._source = source
        self._box = {}
        self._winners = []

    def enter(self, name, coupons):
        if name in self._winners:
            return 0
        self._box[name] = self._box.get(name, 0) + coupons
        return self._box[name]

    def draw(self):
        if not self._box:
            return "-"
        place = self._source.next(sum(self._box.values()))
        for name, coupons in self._box.items():
            if place < coupons:
                break
            place -= coupons
        self._box[name] -= 1
        if self._box[name] == 0:
            del self._box[name]
        self._winners.append(name)
        return name

    def winners(self):
        return list(self._winners)


# ---- The program around your classes. ----
class FixedSource(RandomSource):
    def __init__(self, numbers):
        self.numbers = numbers
        self.at = 0

    def next(self, limit):
        self.at += 1
        return self.numbers[(self.at - 1) % 3] % limit


class NotedSource(RandomSource):
    def __init__(self, inner):
        self.inner = inner
        self.asked = []

    def next(self, limit):
        self.asked.append(limit)
        return self.inner.next(limit)


def main():
    source = NotedSource(SeededSource(1))
    box = LuckyDraw(source)
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("seeded", "fixed"):
            numbers = [int(x) for x in a]
            source = NotedSource(SeededSource(numbers[0]) if name == "seeded" else FixedSource(numbers))
            box = LuckyDraw(source)
        elif name == "enter":
            print(box.enter(a[0], int(a[1])))
        elif name == "draw":
            print(box.draw())
        elif name == "winners":
            got = box.winners()
            print(" ".join(got) or "-")
            got.clear()
        else:
            print(" ".join(map(str, source.asked)) or "-")


main()
