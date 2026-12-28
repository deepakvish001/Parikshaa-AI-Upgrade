import sys
import numpy as np


def pick_crates(known, crate, new):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        at += 4
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        best, far = pick_crates(table[:, :d], table[:, d].astype(np.int64), new)
        out += ["%d %.6f" % (c, x) for c, x in zip(best, far)]
    print("\n".join(out))


main()
