import sys
import numpy as np


def pack4(q):
    bits = np.zeros(len(q) + len(q) % 2, dtype=np.uint8)
    bits[len(q) % 2:] = q.astype(np.int64) & 15
    return bits[0::2] | (bits[1::2] << 4)


def unpack4(data, n):
    wide = data.astype(np.int64)
    q = np.empty(2 * len(wide), dtype=np.int64)
    q[0::2] = wide & 15
    q[1::2] = wide >> 4
    q[q > 7] -= 16
    return q[:n]


def dot4(data, v, scale):
    q = unpack4(data, len(v))
    return scale * int(np.dot(q, v.astype(np.int64)))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, scale = int(data[at]), float(data[at + 1])
        q = np.array(data[at + 2:at + 2 + n], dtype=np.int64).astype(np.int8)
        v = np.array(data[at + 2 + n:at + 2 + 2 * n], dtype=np.int64).astype(np.int8)
        at += 2 + 2 * n
        packed = pack4(q)
        print(" ".join("%d" % a for a in packed))
        print(" ".join("%d" % a for a in unpack4(packed, n)))
        print("%.6f" % dot4(packed, v, scale))


main()
