import sys
import numpy as np


def honest_choice(x, y, fold, k, brakes):
    # learns every slope from its own list of days
    n = len(x)

    def slope(days, brake):
        bottom = brake + (x[days] ** 2).sum()
        return (x[days] * y[days]).sum() / bottom if bottom > 0 else 0.0

    def miss(days, w):
        return ((y[days] - w * x[days]) ** 2).sum()

    def pick(errors):
        low = min(errors)
        return max((b, i) for i, (b, e) in enumerate(zip(brakes.tolist(), errors)) if e <= low + 0.000001)[1]

    picked = []
    total = 0.0
    for o in range(k):
        errors = []
        for brake in brakes.tolist():
            e = 0.0
            for v in range(k):
                if v != o:
                    e += miss(fold == v, slope((fold != o) & (fold != v), brake))
            errors.append(e / (fold != o).sum())
        i = pick(errors)
        picked.append(brakes[i])
        total += miss(fold == o, slope(fold != o, int(brakes[i])))
    easy = [sum(miss(fold == v, slope(fold != v, brake)) for v in range(k)) / n for brake in brakes.tolist()]
    i = pick(easy)
    return np.array(picked), total / n, brakes[i], easy[i]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, m = (int(v) for v in data[at:at + 3])
        at += 3
        brakes = data[at:at + m].copy()
        at += m
        x, y, fold = (data[at + i * n:at + (i + 1) * n].copy() for i in range(3))
        at += 3 * n
        picked, honest, best, easy = honest_choice(x, y, fold, k, brakes)
        print(" ".join(str(int(v)) for v in picked))
        print("%.6f %d %.6f" % (honest, int(best), easy))


main()
