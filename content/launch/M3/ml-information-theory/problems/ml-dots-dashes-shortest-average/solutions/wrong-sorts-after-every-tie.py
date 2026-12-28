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
        heap.sort(reverse=True)
        a, x = heap.pop()
        b, y = heap.pop()
        parent[x] = parent[y] = fresh
        heap.append((a + b, fresh))
        fresh += 1
    depth = [0] * fresh
    for node in range(fresh - 2, -1, -1):
        depth[node] = depth[parent[node]] + 1
    lengths = np.maximum(np.array(depth[:n]), 1)
    news = np.log2(total / counts)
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
