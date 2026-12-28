import sys
import numpy as np


def honest_choice(x, y, fold, k, brakes):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, m = (int(v) for v in data[at:at + 3])
        at += 3
        brakes = data[at:at + m].copy()
        at += m
        x, y, fold = (data[at + i * n:at + (i + 1) * n].copy() for i in range(3))
        at += 3 * n
        picked, honest, best, easy = honest_choice(x, y, fold, k, brakes)
        print(" ".join(str(int(v)) for v in picked))
        print("%.6f %d %.6f" % (honest, int(best), easy))


main()
