import sys
import numpy as np


def scale_both(old, new):
    mean = old.mean(axis=0)
    spread = old.std(axis=0)
    spread[spread == 0] = 1.0
    keep = old.max(axis=0) > old.min(axis=0)
    return (old - mean) / spread * keep, (new - mean) / spread * keep


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + (a + b) * d], dtype=np.float64).reshape(a + b, d)
        at += (a + b) * d
        for table in scale_both(rows[:a].copy(), rows[a:].copy()):
            for row in table:
                print(" ".join("%.6f" % v for v in row))


main()
