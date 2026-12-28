import sys
import numpy as np


def two_walkers(loud, quiet, period, phase, start, steps, lo, hi, lr, b1, b2, eps):
    plain, careful = start.copy(), start.copy()
    m, v, top = np.zeros(len(loud)), np.zeros(len(loud)), np.zeros(len(loud))
    total, lost_plain, lost_careful = np.zeros(len(loud)), np.zeros(len(loud)), np.zeros(len(loud))
    for t in range(1, steps + 1):
        g = np.where(t % period == phase, loud, -quiet)
        total += g
        lost_plain += g * plain
        lost_careful += g * careful
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        top = np.maximum(top, v)
        plain = plain - lr / (np.sqrt(v) + eps) * m
        careful = careful - lr / (np.sqrt(top) + eps) * m
    plain, careful = np.clip(plain, lo, hi), np.clip(careful, lo, hi)
    best = np.minimum(total * lo, total * hi)
    return plain, careful, lost_plain - best, lost_careful - best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        runs, steps = int(data[at]), int(data[at + 1])
        lo, hi, lr, b1, b2, eps = (float(x) for x in data[at + 2:at + 8])
        at += 8
        table = np.array(data[at:at + 5 * runs], dtype=np.float64).reshape(runs, 5)
        at += 5 * runs
        given = [table[:, 0].copy(), table[:, 1].copy(), table[:, 2].astype(np.int64), table[:, 3].astype(np.int64), table[:, 4].copy()]
        before = [a.copy() for a in given]
        result = two_walkers(*given, steps, lo, hi, lr, b1, b2, eps)
        if not all(np.array_equal(a, b) for a, b in zip(before, given)):
            print("an input was changed")
        for row in zip(*result):
            print("%.6f %.6f %.6f %.6f" % row)


main()
