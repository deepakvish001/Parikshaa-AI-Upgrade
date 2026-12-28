import sys
import numpy as np


def fair_tuning(ours, base, again, top, b):
    return 0.0, 0.0, 0, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, again, top, b = (int(v) for v in data[at:at + 5])
        at += 5
        ours = np.array(data[at:at + n], dtype=np.float64)
        base = np.array(data[at + n:at + n + m], dtype=np.float64)
        at += n + m
        print("%.6f %.6f %d %d" % fair_tuning(ours, base, again, top, b))


main()
