import sys
import numpy as np


def day_rules(X, kind, K, new):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, K, m = (int(x) for x in data[at:at + 4])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        kind = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        W, b, said = day_rules(X, kind, K, new)
        for k in range(K):
            out.append(" ".join("%.6f" % v for v in list(W[k]) + [b[k]]))
        out.append(" ".join(str(int(v)) for v in said))
    print("\n".join(out))


main()
