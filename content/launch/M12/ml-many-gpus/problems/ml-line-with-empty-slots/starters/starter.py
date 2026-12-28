import sys
import numpy as np


def line_day(rows, setup, fwd, bwd, belt):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        S, m = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (m, S, S, S, S):
            parts.append(data[at:at + size].copy())
            at += size
        end, idle = line_day(*parts)
        print("%.6f %.6f" % (end, idle))


main()
