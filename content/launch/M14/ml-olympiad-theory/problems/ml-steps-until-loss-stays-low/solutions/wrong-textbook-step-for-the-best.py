import sys
import numpy as np


def steps_until_low(h, etas, eps):
    h = np.unique(h[h > 0])
    if len(h) == 0:
        return 0, np.zeros(len(etas), dtype=np.int64)
    loud = h[h / 2 > eps]
    top = h[-1]
    if len(loud) == 0:
        return 0, np.where(etas * top > 2, -1, 0)
    need = np.log(loud / (2 * eps)) / 2
    x = etas[:, None] * loud
    never = x[:, -1] >= 2
    x[never] = 1.0
    with np.errstate(divide="ignore"):
        speed = -np.where(x < 1, np.log1p(-np.minimum(x, 1)), np.log1p(np.maximum(x, 1) - 2))
    counts = np.maximum(1, np.ceil((need / speed).max(axis=1))).astype(np.int64)
    counts[never] = -1

    def works(k):
        low = -np.expm1(-need / k) / loud
        high = (1 + np.exp(-need / k)) / loud
        return low.max() <= high.min()

    e = 2 / (h[0] + h[-1])
    with np.errstate(divide="ignore"):
        hi = max(1, int(np.ceil((need / -np.log(np.abs(1 - e * loud))).max())))
    lo = hi - 1
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid
        else:
            lo = mid
    return hi, counts


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        h = np.array(data[at:at + n], dtype=np.float64)
        at += n
        etas = np.array(data[at:at + q], dtype=np.float64)
        at += q
        best, counts = steps_until_low(h, etas, eps)
        print(int(best))
        print(*(int(k) for k in counts))


main()
