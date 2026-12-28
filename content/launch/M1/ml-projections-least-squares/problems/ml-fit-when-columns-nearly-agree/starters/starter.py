import sys
import numpy as np


def best_mix(A, y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + m * (n + 1)], dtype=np.float64).reshape(m, n + 1)
        at += m * (n + 1)
        x, fresh, left = best_mix(rows[:, :n].copy(), rows[:, n].copy())
        out.append(" ".join("%.6f" % v for v in np.asarray(x) + 0.0))
        out.append(" ".join("%.6f" % v for v in fresh))
        out.append("%.6f" % left)
    print("\n".join(out))


main()
