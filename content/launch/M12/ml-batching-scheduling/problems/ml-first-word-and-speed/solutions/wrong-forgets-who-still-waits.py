import sys
import numpy as np


def read_log(arrival, who, when):
    n = len(arrival)
    count = np.bincount(who, minlength=n)
    first = np.full(n, 10**9)
    np.minimum.at(first, who, when)
    last = np.zeros(n, dtype=np.int64)
    np.maximum.at(last, who, when)
    wait = np.where(count > 0, first - arrival, -1)
    gap = np.where(count > 1, (last - first) / np.maximum(count - 1, 1), 0.0)
    speed = 1000 * len(when) / (when.max() - arrival[count > 0].min())
    return wait, gap, speed


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        arrival = data[at:at + n].copy()
        who = data[at + n:at + n + m].copy()
        when = data[at + n + m:at + n + 2 * m].copy()
        at += n + 2 * m
        wait, gap, speed = read_log(arrival, who, when)
        for i in range(n):
            out.append("%.6f %.6f" % (wait[i], gap[i]))
        out.append("%.6f" % speed)
    print("\n".join(out))


main()
