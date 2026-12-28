import sys
import numpy as np


def promise_gaps(chance, sick, bins):
    rows = list(zip(chance.tolist(), sick.tolist()))
    expected, worst, too_much = 0.0, 0.0, 0
    for k in range(bins):
        low = k * 10000
        high = low + 10000 if k < bins - 1 else 10000 * bins + 1
        size = said = real = 0
        for c, s in rows:
            if low <= c * bins < high:
                size += 1
                said += c
                real += 10000 * s
        if size == 0:
            continue
        gap = abs(said - real) / 10000 / size
        expected += gap * size / len(rows)
        worst = max(worst, gap)
        too_much += said > real
    return expected, worst, too_much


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
