import sys
import numpy as np


def turned_down(base, marks, factor, keep, span, steps):
    passed = np.searchsorted(np.unique(marks), steps, side="right")
    notched = base * factor ** passed.astype(np.float64)
    smooth = base * keep ** (steps / span)
    return notched, smooth


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, q = int(data[at]), int(data[at + 1])
        base, factor, keep = (float(x) for x in data[at + 2:at + 5])
        span = int(data[at + 5])
        at += 6
        marks = np.array(data[at:at + m], dtype=np.int64)
        at += m
        steps = np.array(data[at:at + q], dtype=np.int64)
        at += q
        old = marks.copy(), steps.copy()
        notched, smooth = turned_down(base, marks, factor, keep, span, steps)
        if not (np.array_equal(old[0], marks) and np.array_equal(old[1], steps)):
            print("the inputs were changed")
        print(" ".join("%.12f" % x for x in notched))
        print(" ".join("%.12f" % x for x in smooth))


main()
