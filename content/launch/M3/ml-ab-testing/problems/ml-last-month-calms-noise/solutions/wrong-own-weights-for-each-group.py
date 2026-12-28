import sys
import numpy as np


def calmer_gap(before, now, new_page):
    groups = [new_page == 0, new_page == 1]
    x, y = before.astype(np.float64), now.astype(np.float64)
    for g in groups:
        x[g] -= x[g].mean(axis=0)
        y[g] -= y[g].mean()
    calm = now.astype(np.float64)
    for g in groups:
        theta = np.linalg.lstsq(x[g], y[g], rcond=None)[0]
        calm[g] -= (before[g] - before.mean(axis=0)) @ theta

    def error2(v):
        return sum(v[g].var(ddof=1) / np.count_nonzero(g) for g in groups)

    plain, after = error2(now), error2(calm)
    gap = calm[groups[1]].mean() - calm[groups[0]].mean()
    return gap, np.sqrt(after), 1 - after / plain if plain > 0 else 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + n * (k + 2)].reshape(n, k + 2)
        at += n * (k + 2)
        result = calmer_gap(table[:, 2:].copy(), table[:, 1].copy(), table[:, 0].copy())
        print("%.9f %.9f %.9f" % tuple(float(v) + 0.0 for v in result))


main()
