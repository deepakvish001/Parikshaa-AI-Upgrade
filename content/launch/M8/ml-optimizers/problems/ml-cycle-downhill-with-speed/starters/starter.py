import sys
import numpy as np


def ride_down(start, steep, lr, keep, steps):
    pass


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(lines[0])):
        d, steps, lr, keep = lines[at].split()
        kind = np.float64 if "." in lines[at + 1] else np.int64
        start = np.array(lines[at + 1].split(), dtype=kind)
        steep = np.array(lines[at + 2].split(), dtype=np.float64)
        at += 3
        before = (start.copy(), steep.copy())
        path = ride_down(start, steep, float(lr), float(keep), int(steps))
        if not (np.array_equal(start, before[0]) and np.array_equal(steep, before[1])):
            out.append("input changed")
        else:
            for row in path:
                out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
