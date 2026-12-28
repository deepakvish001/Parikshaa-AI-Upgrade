import sys
import heapq

import numpy as np


def plan_jobs(mins, needs, lines):
    n = len(mins)
    by = np.argsort(needs[:, 0], kind="stable")
    after = needs[by, 1].tolist()
    edge = np.concatenate(([0], np.cumsum(np.bincount(needs[:, 0], minlength=n)))).tolist()
    waits = np.bincount(needs[:, 1], minlength=n)
    left = waits.tolist()
    order = np.flatnonzero(waits == 0).tolist()
    for j in order:
        for b in after[edge[j]:edge[j + 1]]:
            left[b] -= 1
            if left[b] == 0:
                order.append(b)
    if len(order) < n:
        stuck = np.array(left) > 0
        used = np.zeros(n, dtype=bool)
        used[needs[stuck[needs[:, 1]], 0]] = True
        return np.flatnonzero(stuck & used), -1, -1
    time = mins.tolist()
    tail = time[:]
    for j in reversed(order):
        tail[j] += max((tail[b] for b in after[edge[j]:edge[j + 1]]), default=0)
    left = waits.tolist()
    ready = [(-tail[j], j) for j in range(n) if left[j] == 0]
    heapq.heapify(ready)
    running, start, now = [], [0] * n, 0
    while ready or running:
        while ready and len(running) < lines:
            j = heapq.heappop(ready)[1]
            start[j] = now
            heapq.heappush(running, (now + time[j], j))
        now = running[0][0]
        while running and running[0][0] == now:
            j = heapq.heappop(running)[1]
            for b in after[edge[j]:edge[j + 1]]:
                left[b] -= 1
                if left[b] == 0:
                    heapq.heappush(ready, (-tail[b], b))
    return np.array(start), now, max(tail)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, lines = [int(x) for x in data[at:at + 3]]
        at += 3
        mins = data[at:at + n]
        at += n
        needs = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        first, finish, chain = plan_jobs(mins, needs, lines)
        if finish < 0:
            print("loop", len(first))
        else:
            print("plan", int(finish), int(chain))
        print(*[int(x) for x in first])


main()
