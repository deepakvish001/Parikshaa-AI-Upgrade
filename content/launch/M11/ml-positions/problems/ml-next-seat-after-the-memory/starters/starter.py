import sys
import numpy as np


def read_chunk(cache_k, cache_v, q, k, v, base):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, T, d, m, base, c = [int(x) for x in data[at:at + 6]]
        at += 6
        sizes = [int(x) for x in data[at:at + c]]
        at += c
        size = H * T * (2 * d + m)
        table = np.array(data[at:at + size], dtype=np.float64).reshape(H, T, 2 * d + m)
        at += size
        q, k, v = table[:, :, :d], table[:, :, d:2 * d], table[:, :, 2 * d:]
        cache_k, cache_v = np.zeros((H, 0, d)), np.zeros((H, 0, m))
        outs, start = [], 0
        for n in sizes:
            end = start + n
            out, cache_k, cache_v = read_chunk(cache_k, cache_v, q[:, start:end].copy(), k[:, start:end].copy(), v[:, start:end].copy(), base)
            outs.append(out)
            start = end
        for row in np.concatenate(outs, axis=1).reshape(H * T, m).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
