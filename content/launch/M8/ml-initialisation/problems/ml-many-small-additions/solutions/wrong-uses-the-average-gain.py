import sys
import numpy as np


def tune_branches(v0, gains, targets):
    n = len(gains)
    total, top = gains.sum(), gains.max()
    c = np.full(len(targets), -1.0)
    c[targets == v0] = 0.0
    for j in np.flatnonzero(targets > v0) if top > 0 else []:
        need = np.log(targets[j] / v0)
        low, high = need / total, np.expm1(need) / top
        for _ in range(46):
            mid = np.sqrt(low * high)
            if np.log1p(mid * gains).sum() < need:
                low = mid
            else:
                high = mid
        c[j] = np.sqrt(np.expm1(need / n) / gains.mean() * n)
    rule = (np.log(v0) + np.log1p(gains / n).sum()) / np.log(10)
    return c, rule


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, v0 = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gains = np.array(data[at:at + n], dtype=np.float64)
        at += n
        targets = np.array(data[at:at + k], dtype=np.float64)
        at += k
        c, rule = tune_branches(v0, gains, targets)
        print(" ".join("%.9f" % v for v in c))
        print("%.9f" % rule)


main()
