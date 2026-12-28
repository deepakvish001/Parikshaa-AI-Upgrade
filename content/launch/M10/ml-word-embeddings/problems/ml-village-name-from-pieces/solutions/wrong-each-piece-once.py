import sys
import numpy as np


def bucket_of(piece, B):
    h = 0
    for ch in piece:
        h = (h * 31 + ord(ch)) % 1000003
    return h % B


def read_names(names, own, buckets, lo, hi, queries):
    B, d = buckets.shape
    place = {w: i for i, w in enumerate(names)}

    def build(words):
        table = np.zeros((len(words), d))
        counts = np.zeros(len(words), dtype=np.int64)
        for i, w in enumerate(words):
            m = "<" + w + ">"
            ids = [bucket_of(p, B) for p in {m[s:s + size] for size in range(lo, hi + 1) for s in range(len(m) - size + 1)}]
            parts = counts[i] = len(ids)
            if ids:
                table[i] = buckets[ids].sum(axis=0)
            if w in place:
                table[i] += own[place[w]]
                parts += 1
            table[i] /= max(parts, 1)
        return table, counts

    def unit(table):
        size = np.sqrt((table * table).sum(axis=1, keepdims=True))
        return table / np.where(size == 0, 1.0, size)

    known, _ = build(names)
    vectors, counts = build(queries)
    cos = unit(vectors) @ unit(known).T
    for i, w in enumerate(queries):
        if w in place:
            cos[i, place[w]] = -np.inf
    top = cos.max(axis=1, keepdims=True)
    nearest = (cos >= top - 1e-9).argmax(axis=1)
    return vectors, counts, nearest, cos[np.arange(len(queries)), nearest]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, B, d, lo, hi = [int(x) for x in data[at:at + 5]]
        at += 5
        names, own = [], []
        for _ in range(V):
            names.append(data[at])
            own.append(data[at + 1:at + 1 + d])
            at += 1 + d
        own = np.array(own, dtype=np.float64)
        buckets = np.array(data[at:at + B * d], dtype=np.float64).reshape(B, d)
        at += B * d
        Q = int(data[at])
        queries = data[at + 1:at + 1 + Q]
        at += 1 + Q
        vectors, counts, nearest, cosines = read_names(names, own, buckets, lo, hi, queries)
        for v, k, i, c in zip(vectors, counts, nearest, cosines):
            print(int(k), int(i), "%.6f" % (c + 0.0), " ".join("%.6f" % x for x in (v + 0.0).tolist()))


main()
