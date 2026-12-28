import sys
import numpy as np


def plan_for_teams(amount, risk, anger, fee, share, teams):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, anger, fee, share = (int(v) for v in data[at:at + 5])
        at += 5
        amount = data[at:at + n].copy()
        risk = data[at + n:at + 2 * n].copy()
        teams = data[at + 2 * n:at + 2 * n + q].copy()
        at += 2 * n + q
        for row in zip(*plan_for_teams(amount, risk, anger, fee, share, teams)):
            print("%.4f %d %d %d" % row)


main()
