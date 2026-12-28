import sys
import numpy as np


def phi(x):
    """The feature map, used on every number of an array."""
    size = 1.0 + np.abs(x)
    return np.where(x >= 0, size, 1.0 / size)


def long_talk(Q, K, V, start):
    fq, fk = phi(Q), phi(K)
    out = np.zeros(V.shape)
    first = 0
    for i in range(len(V)):
        if start[i] == 1:
            first = i
        w = fk[first:i + 1] @ fq[i]
        out[i] = w @ V[first:i + 1] / w.sum()
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        start = np.array(data[at:at + n], dtype=np.int64)
        at += n
        tables = []
        for wide in (d, d, m):
            tables.append(np.array(data[at:at + n * wide], dtype=np.float64).reshape(n, wide))
            at += n * wide
        out = np.asarray(long_talk(tables[0], tables[1], tables[2], start), dtype=np.float64)
        if out.shape != (n, m):
            print("wrong shape", out.shape)
            return
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out.tolist()))


main()
