import sys
import numpy as np


def read_out(cls, tiles, pos, wq, wk, wv, gh, gw):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        gh, gw, D, d = [int(x) for x in data[at:at + 4]]
        at += 4
        N = gh * gw
        parts = []
        for shape in ((D,), (N, D), (N + 1, D), (D, d), (D, d), (D, d)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        own, tile_map, out = read_out(*parts, gh, gw)
        print(" ".join("%.6f" % x for x in [float(own)] + np.asarray(out).tolist()))
        for row in np.asarray(tile_map).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
