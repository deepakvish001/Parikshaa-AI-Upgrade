from bisect import bisect_left, bisect_right, insort


class SlipIds:
    def __init__(self, shards, shard_bits, seq_bits):
        # TODO: the settings, and what you must count
        pass

    def make(self, time, farmer):
        return 0

    def read(self, id):
        return (0, 0, 0)

    def page(self, store, shard, start, end, count, after):
        return []


# ---- The program around your class. ----
class Store:
    def __init__(self, shards):
        self.ids = [[] for _ in range(shards)]
        self.rows = 0

    def scan(self, shard, low, high, count):
        ids = self.ids[shard]
        a, b = bisect_left(ids, low), bisect_right(ids, high)
        found = ids[a:min(b, a + count)]
        self.rows += len(found)
        return found


def main():
    q = int(input())
    shards, shard_bits, seq_bits = [int(x) for x in input().split()]
    maker, store = SlipIds(shards, shard_bits, seq_bits), Store(shards)
    for _ in range(q - 1):
        kind, *w = input().split()
        if kind == "slip":
            id = maker.make(int(w[0]), int(w[1]))
            if id is not None:
                insort(store.ids[int(w[1]) % shards], id)
            print("full" if id is None else id)
        elif kind == "read":
            print(*maker.read(int(w[0])))
        else:
            shard, start, end, count = [int(x) for x in w[:4]]
            after = None if w[4] == "-" else int(w[4])
            store.rows = 0
            found = maker.page(store, shard, start, end, count, after)
            print(*(found or ["none"]), "rows", store.rows)


main()
