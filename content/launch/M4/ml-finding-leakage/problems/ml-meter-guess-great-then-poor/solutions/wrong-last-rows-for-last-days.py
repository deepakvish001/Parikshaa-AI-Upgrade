import sys
import numpy as np


def past_average(meter, day, units, w, empty):
    step = int(day.max()) + w + 1
    key = meter * step + day
    order = np.argsort(key, kind="stable")
    keys = key[order]
    total = np.append(0.0, np.cumsum(units[order]))
    start = np.maximum(np.searchsorted(keys, meter * step, side="left"), np.searchsorted(keys, key, side="left") - w)
    end = np.searchsorted(keys, key, side="left")
    count = end - start
    answer = (total[end] - total[start]) / np.maximum(count, 1)
    return np.where(count > 0, answer, empty)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, w, empty = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        meter = np.array(data[at:at + 3 * n:3], dtype=np.int64)
        day = np.array(data[at + 1:at + 3 * n:3], dtype=np.int64)
        units = np.array(data[at + 2:at + 3 * n:3], dtype=np.float64)
        at += 3 * n
        out.append(" ".join("%.6f" % x for x in past_average(meter, day, units, w, empty)))
    print("\n".join(out))


main()
