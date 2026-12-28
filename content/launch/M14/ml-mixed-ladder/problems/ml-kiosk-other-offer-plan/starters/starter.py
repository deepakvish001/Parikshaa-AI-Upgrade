import sys
import numpy as np


def other_plan_earns(kind, offer, chance, money, plan):
    return 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        plan = np.array(data[at:at + c * k], dtype=np.float64).reshape(c, k)
        at += c * k
        log = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        mean, error = other_plan_earns(log[:, 0].astype(np.int64), log[:, 1].astype(np.int64), log[:, 2].copy(), log[:, 3].copy(), plan)
        print("%.6f %.6f" % (mean, error))


main()
