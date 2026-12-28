import sys
import numpy as np


def never_falling_map(points, fraud, weight, queries):
    return 0.0, 0, np.zeros(len(queries))


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (n, n, n, m):
            parts.append(data[at:at + size].copy())
            at += size
        score, count, answers = never_falling_map(*parts)
        print("%.6f %d" % (score, count))
        print(" ".join("%.6f" % v for v in answers))


main()
