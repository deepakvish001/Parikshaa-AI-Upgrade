import sys
import numpy as np


def paid_minutes(come, go, g, a, b):
    start = come + g
    paid = go > start
    starts = np.sort(start[paid])
    ends = np.sort(go[paid])

    def before(times, x):
        sums = np.r_[0, np.cumsum(times, dtype=np.int32)]
        k = np.searchsorted(times, x)
        return k * x - sums[k]

    return before(starts, b) - before(ends, b) - before(starts, a) + before(ends, a)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, q, g = data[at:at + 3].tolist()
        at += 3
        come = data[at:at + n]
        go = data[at + n:at + 2 * n]
        at += 2 * n
        a = data[at:at + q]
        b = data[at + q:at + 2 * q]
        at += 2 * q
        print("\n".join(map(str, paid_minutes(come, go, g, a, b).tolist())))


main()
