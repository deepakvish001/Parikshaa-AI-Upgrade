import sys
import numpy as np


def three_lengths(start, end):
    slides = np.abs(end - start)
    return slides.sum(), np.sqrt((slides ** 2).sum()), slides.max()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d = int(data[at])
        at += 1
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        end = np.array(data[at:at + d], dtype=np.float64)
        at += d
        kept = start.copy(), end.copy()
        one, two, top = three_lengths(start, end)
        print("%.6f %.6f %.6f" % (one, two, top))
        if not (np.array_equal(start, kept[0]) and np.array_equal(end, kept[1])):
            print("the inputs were changed")


main()
