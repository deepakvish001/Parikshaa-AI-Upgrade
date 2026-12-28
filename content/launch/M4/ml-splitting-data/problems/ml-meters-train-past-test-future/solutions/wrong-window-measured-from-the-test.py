import sys
import numpy as np


def future_rounds(day, use, first, window, gap, horizon):
    order = np.argsort(day, kind="stable")
    d = day[order]
    total = np.concatenate(([0], np.cumsum(use[order])))
    start = np.arange(first, d[-1] + 1, horizon)
    end = start - gap
    hi = np.searchsorted(d, end, side="left")
    lo = np.minimum(hi, np.searchsorted(d, start - window, side="left")) if window > 0 else np.zeros_like(hi)
    a = np.searchsorted(d, start, side="left")
    b = np.searchsorted(d, start + horizon, side="left")
    train, test = hi - lo, b - a
    new = (total[b] - total[a]) / np.maximum(test, 1)
    old = (total[hi] - total[lo]) / np.maximum(train, 1)
    return train, test, np.where((train > 0) & (test > 0), new - old, 0.0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, first, window, gap, horizon = (int(x) for x in data[at:at + 5])
        at += 5
        day = data[at:at + n].copy()
        use = data[at + n:at + 2 * n].copy()
        at += 2 * n
        train, test, drift = future_rounds(day, use, first, window, gap, horizon)
        print(" ".join(str(int(x)) for x in train))
        print(" ".join(str(int(x)) for x in test))
        print(" ".join("%.6f" % x for x in drift))


main()
