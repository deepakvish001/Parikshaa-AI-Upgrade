import sys
import numpy as np


def name_plants(X, kind, K, blend, new):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, K, m = (int(x) for x in data[at:at + 4])
        blend = float(data[at + 4])
        at += 5
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        kind = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        pick, score = name_plants(X, kind, K, blend, new)
        for p, s in zip(pick, score):
            out.append("%d %.6f" % (p, s))
    print("\n".join(out))


main()
