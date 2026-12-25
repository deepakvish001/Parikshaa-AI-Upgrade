import sys
import numpy as np


def settle_plot(field, r1, r2, c1, c2, lo, hi):
    plot = field[r1 - 1:r2, c1 - 1:c2]
    changed = int(np.count_nonzero((plot < lo) | (plot > hi)))
    np.clip(field, lo, hi, out=field)
    return changed


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        h, w, r1, r2, c1, c2, lo, hi = data[pos:pos + 8].tolist()
        pos += 8
        field = data[pos:pos + h * w].reshape(h, w).copy()
        pos += h * w
        print(int(settle_plot(field, r1, r2, c1, c2, lo, hi)))
        for row in field.tolist():
            print(*row)


main()
