import sys
import numpy as np


def landmark_gp(t, y, z, new, s, ell, v):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        s, ell, v = [float(x) for x in data[at + 3:at + 6]]
        at += 6
        t, y = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        z, new = data[at:at + m], data[at + m:at + m + r]
        at += m + r
        value, mean, var = landmark_gp(t, y, z, new, s, ell, v)
        out.append("%.8f" % value)
        for a, b in zip(mean, var):
            out.append("%.8f %.8f" % (a, b))
    print("\n".join(out))


main()
