import sys
import numpy as np


def ride_down(start, steep, lr, keep, steps):
    path = np.zeros((steps + 1, len(start)), dtype=np.float64)
    path[0] = start
    v = np.zeros(len(start), dtype=np.float64)
    for j in range(1, steps + 1):
        g = steep * path[j - 1]
        v = keep * v + (1 - keep) * g
        path[j] = path[j - 1] - lr * v
    return path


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
