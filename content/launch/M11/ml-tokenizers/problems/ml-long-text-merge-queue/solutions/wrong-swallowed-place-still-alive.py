import sys
import heapq
import numpy as np


def merge_roll(ids, left, right, base):
    n = len(ids)
    row = ids.tolist()
    rank = {pair: r for r, pair in enumerate(zip(left.tolist(), right.tolist()))}
    after = list(range(1, n + 1))
    before = list(range(-1, n - 1))
    queue = []
    for i in range(n - 1):
        r = rank.get((row[i], row[i + 1]))
        if r is not None:
            queue.append((r, i))
    heapq.heapify(queue)
    gone = []
    while queue:
        r, i = heapq.heappop(queue)
        j = after[i]
        if row[i] < 0 or j >= n or rank.get((row[i], row[j])) != r:
            continue
        row[i] = base + r
        gone.append(j)
        k = after[j]
        after[i] = k
        if k < n:
            before[k] = i
            s = rank.get((row[i], row[k]))
            if s is not None:
                heapq.heappush(queue, (s, i))
        h = before[i]
        if h >= 0:
            s = rank.get((row[h], row[i]))
            if s is not None:
                heapq.heappush(queue, (s, h))
    for j in gone:
        row[j] = -1
    done = np.array(row, dtype=np.int64)
    return done[done >= 0]


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, base = (int(v) for v in data[at:at + 3])
        at += 3
        ids = data[at:at + n].copy()
        at += n
        table = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        row = merge_roll(ids, table[:, 0].copy(), table[:, 1].copy(), base)
        print(len(row))
        print(" ".join(map(str, row.tolist())))


main()
