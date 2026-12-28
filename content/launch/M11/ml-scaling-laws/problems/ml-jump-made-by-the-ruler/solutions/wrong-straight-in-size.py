import sys
import numpy as np


def measure_the_jump(sizes, right, lengths, mark):
    k = lengths[:, None]
    scaled = (right / right[-1]) ** k
    jump = np.diff(scaled, axis=1).max(axis=1) / (1.0 - scaled[:, 0])
    x = np.log10(sizes)
    whole = right ** k
    reached = whole >= mark
    i = reached.argmax(axis=1)
    j = np.maximum(i, 1)
    row = np.arange(len(lengths))
    low, high = whole[row, j - 1], whole[row, j]
    gap = np.where(high > low, high - low, 1.0)
    place = np.log10(np.maximum(sizes[j - 1] + (mark - low) / gap * (sizes[j] - sizes[j - 1]), 1e-9))
    place = np.where(i == 0, x[0], place)
    place = np.where(reached[:, -1], place, -1.0)
    return jump, place


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, mark = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        sizes = np.array(data[at:at + n], dtype=np.float64)
        at += n
        right = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lengths = np.array(data[at:at + m], dtype=np.int64)
        at += m
        jump, place = measure_the_jump(sizes, right, lengths, mark)
        for a, b in zip(jump, place):
            out.append("%.9f %.9f" % (a, b))
    print("\n".join(out))


main()
