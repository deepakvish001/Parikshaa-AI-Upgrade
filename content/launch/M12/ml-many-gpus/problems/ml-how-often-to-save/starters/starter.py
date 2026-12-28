import sys
import numpy as np


def plan_saves(work, fail, save, restart):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    q = int(data[0])
    rows = data[1:1 + 4 * q].reshape(q, 4)
    result = plan_saves(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), rows[:, 3].copy())
    for gap, slow, n, hours in zip(*[np.asarray(r).tolist() for r in result]):
        print("%.9f %.9f %d %.9f" % (gap, slow, round(n), hours))


main()
