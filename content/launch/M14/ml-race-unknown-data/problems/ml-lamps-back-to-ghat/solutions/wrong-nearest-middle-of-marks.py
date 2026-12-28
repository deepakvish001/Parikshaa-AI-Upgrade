import sys
import numpy as np


def trace_lamps(spots, marks, k):
    middle = np.array([spots[marks == c].mean(axis=0) for c in range(k)])
    return ((spots[:, None] - middle[None]) ** 2).sum(axis=2).argmin(axis=1)
    n = len(spots)
    apart = spots[:, None, :] - spots[None, :, :]
    length = np.sqrt((apart ** 2).sum(axis=2))
    step = (length / (np.median(length) + 1e-12)) ** 5
    name = marks.copy()
    cost = np.where(marks >= 0, 0.0, np.inf)
    waiting = np.ones(n, dtype=bool)
    for _ in range(n):
        i = int(np.argmin(np.where(waiting, cost, np.inf)))
        waiting[i] = False
        through = cost[i] + step[i]
        better = waiting & (through < cost)
        cost[better] = through[better]
        name[better] = name[i]
    return name


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, marked, per, lost = map(int, data[at + 2:at + 6])
        at += 6
        n = k * per + lost
        table = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        print(*[int(x) for x in trace_lamps(table[:, :2], table[:, 2].astype(np.int64), k)])


main()
