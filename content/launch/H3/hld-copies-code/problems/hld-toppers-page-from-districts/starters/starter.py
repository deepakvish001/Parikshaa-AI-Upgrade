import heapq


class Toppers:
    def __init__(self, shards):
        # TODO: what do you keep between two pages?
        self.shards = shards

    def more(self, k):
        return []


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
