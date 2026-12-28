import sys
import heapq

import numpy as np


def shortest_words(counts):
    n = len(counts)
    total = int(counts.sum())
    heap = [(c, i) for i, c in enumerate(counts.tolist())]
    heapq.heapify(heap)
    parent = [0] * (2 * n - 1)
    fresh = n
    while len(heap) > 1:
        a, x = heapq.heappop(heap)
        b, y = heapq.heappop(heap)
        parent[x] = parent[y] = fresh
        heapq.heappush(heap, (a + b, fresh))
        fresh += 1
    depth = [0] * fresh
    for node in range(fresh - 2, -1, -1):
        depth[node] = depth[parent[node]] + 1
    news = np.log2(total / counts)
    lengths = np.maximum(np.ceil(news), 1).astype(np.int64)
    rounded = np.maximum(np.ceil(news), 1)
    return lengths, (counts * lengths).sum() / total, (counts * news).sum() / total, (counts * rounded).sum() / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        lengths, average, floor, rounded = shortest_words(counts)
        print(*[int(x) for x in lengths])
        print("%.9f %.9f %.9f" % (average, floor, rounded))


main()
