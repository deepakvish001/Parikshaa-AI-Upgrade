import sys
import numpy as np


def nearest_depot(parcels, depots):
    g = ((parcels[:, None, :] - depots[None, :, :])**2).sum(axis=2)
    w = g.argmin(axis=1)
    return w, g[np.arange(len(g)), w]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d = (int(v) for v in data[at:at + 3])
        at += 3
        parcels = data[at:at + n * d].reshape(n, d)
        at += n * d
        depots = data[at:at + m * d].reshape(m, d)
        at += m * d
        where, gap = nearest_depot(parcels, depots)
        for i in range(n):
            out.append("%d %d" % (where[i], round(float(gap[i]))))
    print("\n".join(out))


main()
