from bisect import bisect_left, bisect_right, insort


class SlipIds:
    def __init__(self, shards, shard_bits, seq_bits):
        self.shards, self.shard_bits, self.seq_bits = shards, shard_bits, seq_bits
        self.top_seq = (1 << seq_bits) - 1
        self.used = {}

    def pack(self, time, shard, seq):
        return (time << self.shard_bits | shard) << self.seq_bits | seq

    def make(self, time, farmer):
        shard = farmer % self.shards
        if self.used and next(iter(self.used))[0] != time:
            self.used = {}
        seq = self.used.get((time, shard), 0)
        if seq > self.top_seq:
            return None
        self.used[(time, shard)] = seq + 1
        return self.pack(time, shard, seq)

    def read(self, id):
        high = id >> self.seq_bits
        shard = high & ((1 << self.shard_bits) - 1)
        return (high >> self.shard_bits, shard, id & self.top_seq)

    def page(self, store, shard, start, end, count, after):
        low = self.pack(start, shard, 0)
        high = self.pack(end, shard, self.top_seq)
        if after is not None:
            low = max(low, after + 1)
        return store.scan(shard, low, high, count)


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
