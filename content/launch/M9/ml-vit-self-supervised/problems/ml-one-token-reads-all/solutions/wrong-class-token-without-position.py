import sys
import numpy as np


def read_out(cls, tiles, pos, wq, wk, wv, gh, gw):
    z = np.vstack([cls, tiles + pos[1:]])
    q = z[0] @ wq
    s = (z @ wk) @ q / np.sqrt(wq.shape[1])
    a = np.exp(s - s.max())
    a /= a.sum()
    m = np.exp(s[1:] - s[1:].max())
    m /= m.sum()
    return a[0], m.reshape(gh, gw), a @ (z @ wv)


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
