import sys
import numpy as np


def plan_saves(work, fail, save, restart):
    def hours(x):
        return (fail + restart) * np.expm1((x + save) / fail)

    c = save / fail
    y = np.ones_like(c)
    for _ in range(60):
        y = y + (-np.expm1(-y - c) - y) / -np.expm1(-y - c)
    gap = y * fail
    few = np.maximum(1.0, np.round(work / gap))
    return gap, hours(gap) / gap, few, few * hours(work / few)
    cost_few = few * hours(work / few)
    cost_more = (few + 1) * hours(work / (few + 1))
    more = cost_more < cost_few
    return gap, hours(gap) / gap, few + more, np.where(more, cost_more, cost_few)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    q = int(data[0])
    rows = data[1:1 + 4 * q].reshape(q, 4)
    result = plan_saves(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), rows[:, 3].copy())
    for gap, slow, n, hours in zip(*[np.asarray(r).tolist() for r in result]):
        print("%.9f %.9f %d %.9f" % (gap, slow, round(n), hours))


main()
