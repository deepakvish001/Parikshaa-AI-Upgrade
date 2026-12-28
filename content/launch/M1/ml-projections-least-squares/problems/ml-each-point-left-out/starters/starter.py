import sys
import numpy as np


def left_out_errors(A, y):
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
        for e in left_out_errors(rows[:, :n].copy(), rows[:, n].copy()):
            out.append("alone" if np.isnan(e) else "%.6f" % (round(float(e), 6) + 0.0))
    print("\n".join(out))


main()
