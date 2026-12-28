import sys
import numpy as np


def promise_gaps(chance, sick, bins):
    part = np.maximum(-(-chance * bins // 10000) - 1, 0)
    size = np.bincount(part, minlength=bins)
    said = np.bincount(part, weights=chance, minlength=bins)
    real = np.bincount(part, weights=10000 * sick, minlength=bins)
    used = size > 0
    size, over = size[used], (said - real)[used]
    gap = np.abs(over) / 10000 / size
    expected = np.sum(gap * size) / len(chance)
    return expected, gap.max(), int(np.sum(over > 0))


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, bins = int(data[at]), int(data[at + 1])
        at += 2
        chance = data[at:at + n].copy()
        at += n
        sick = data[at:at + n].copy()
        at += n
        e, w, c = promise_gaps(chance, sick, bins)
        print("%.6f %.6f %d" % (e, w, c))


main()
