import sys
import numpy as np


def keep_inside(readings, lo, hi):
    raised = int((readings < lo).sum())
    lowered = int((readings > hi).sum())
    kept = readings.copy()
    kept[readings < lo] = lo
    kept[readings > hi] = hi
    return kept, raised, lowered


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, lo, hi = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        tokens = data[at:at + n]
        at += n
        whole = not any("." in w for w in tokens)
        readings = np.array(tokens, dtype=np.int64 if whole else np.float64)
        kept, raised, lowered = keep_inside(readings, lo, hi)
        print(raised, lowered)
        print(" ".join("%.2f" % x for x in kept))


main()
