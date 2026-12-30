import heapq


class Toppers:
    def __init__(self, shards):
        self.shards = shards
        self.waiting = []                       # (-marks, shard, name), one a shard
        self.owed = list(range(len(shards)))    # shards with no waiting row

    def more(self, k):
        page = []
        for i in self.owed:
            for _ in range(k):
                row = self.shards[i].next()
                if row is not None:
                    heapq.heappush(self.waiting, (-row[1], i, row[0]))
        self.owed = []
        while len(page) < k:
            for i in self.owed:
                row = self.shards[i].next()
                if row is not None:
                    heapq.heappush(self.waiting, (-row[1], i, row[0]))
            self.owed = []
            if not self.waiting:
                break
            minus, i, name = heapq.heappop(self.waiting)
            page.append((name, -minus))
            self.owed.append(i)
        return page


# ---- The program around your class. ----
class Shard:
    moved = 0       # rows moved by all shards together

    def __init__(self, rows):
        self._rows = iter(rows)

    def next(self):
        row = next(self._rows, None)
        if row is not None:
            Shard.moved += 1
        return row


def main():
    q = int(input())
    s = int(input())
    shards = []
    for _ in range(s):
        rows = []
        for one in input().split():
            if one != "-":
                name, marks = one.split(":")
                rows.append((name, int(marks)))
        shards.append(Shard(rows))
    toppers = Toppers(shards)
    for _ in range(q - 1 - s):
        page = toppers.more(int(input().split()[1]))
        print(" ".join(f"{name}:{marks}" for name, marks in page) or "-")
        print("moved", Shard.moved)


main()
