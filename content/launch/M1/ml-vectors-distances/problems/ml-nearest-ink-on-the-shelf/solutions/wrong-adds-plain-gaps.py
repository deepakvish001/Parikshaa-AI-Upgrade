import sys
import numpy as np


def closest_ink(inks, dots):
    x = inks.astype(np.float64)
    y = dots.astype(np.float64)
    gap = (y * y).sum(axis=1)[:, None] + (x * x).sum(axis=1) - 2 * (y @ x.T)
    row = np.array([np.abs(x - dot).sum(axis=1).argmin() for dot in y])
    return row, np.sqrt(gap[np.arange(len(y)), row])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, q, d = (int(v) for v in data[at:at + 3])
        at += 3
        inks = data[at:at + k * d].reshape(k, d).astype(np.uint8)
        at += k * d
        dots = data[at:at + q * d].reshape(q, d).astype(np.uint8)
        at += q * d
        inks_before, dots_before = inks.copy(), dots.copy()
        rows, far = closest_ink(inks, dots)
        out += ["%d %.6f" % (rows[i], far[i]) for i in range(q)]
        if not (np.array_equal(inks, inks_before) and np.array_equal(dots, dots_before)):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
