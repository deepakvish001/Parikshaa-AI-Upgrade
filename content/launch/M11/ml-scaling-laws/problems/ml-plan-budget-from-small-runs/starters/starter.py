import sys
import numpy as np


def pick_plan(pilots, alpha, beta, plans, C, U, R, M):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p = int(data[at]), int(data[at + 1])
        alpha, beta = float(data[at + 2]), float(data[at + 3])
        C, U, R, M = [float(x) for x in data[at + 4:at + 8]]
        at += 8
        pilots = np.array(data[at:at + 3 * k], dtype=np.float64).reshape(k, 3)
        at += 3 * k
        plans = np.array(data[at:at + 2 * p], dtype=np.float64).reshape(p, 2)
        at += 2 * p
        best, loss, rms = pick_plan(pilots, alpha, beta, plans, C, U, R, M)
        print("%d %.6f %.6f" % (best, loss, rms))


main()
