import sys
import numpy as np


def bucket_of(piece, B):
    h = 0
    for ch in piece:
        h = (h * 31 + ord(ch)) % 1000003
    return h % B


def read_names(names, own, buckets, lo, hi, queries):
    pass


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
