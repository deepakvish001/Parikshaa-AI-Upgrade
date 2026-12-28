import sys
import numpy as np


def gap_of_the_line(X, y, w, b):
    # TODO: return gap, rows, new_b, best_gap
    return 0.0, np.array([0]), 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, b = (int(v) for v in data[at:at + 3])
        at += 3
        w = data[at:at + d].copy()
        at += d
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        gap, rows, new_b, best_gap = gap_of_the_line(table[:, :d].copy(), table[:, d].copy(), w, b)
        print("%.9f %.9f %.9f" % (gap, new_b, best_gap))
        print(" ".join(str(int(i)) for i in rows))


main()
