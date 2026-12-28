import sys
import numpy as np


def trace_lamps(spots, marks, k):
    n = len(spots)
    apart = spots[:, None, :] - spots[None, :, :]
    length = np.sqrt((apart ** 2).sum(axis=2))
    size = min(40, n - 1)
    edge = np.sort(length, axis=1)[:, size]
    near = (length <= edge[:, None]) | (length <= edge[None, :])
    np.fill_diagonal(near, False)
    share = np.zeros((n, k))
    fixed = marks >= 0
    for _ in range(300):
        share[fixed] = np.eye(k)[marks[fixed]]
        share = near @ share / near.sum(axis=1, keepdims=True)
    return share.argmax(axis=1)
    step = length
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
