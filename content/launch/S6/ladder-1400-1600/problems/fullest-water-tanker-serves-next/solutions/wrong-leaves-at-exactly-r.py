import sys


def serve_requests(r, T, cap, asks):
    heap = [(-c, j) for j, c in enumerate(cap, 1)]
    heapq.heapify(heap)
    away = deque()
    served = []
    for i, x in enumerate(asks):
        while away and away[0][0] <= i:
            j = away.popleft()[1]
            heapq.heappush(heap, (-cap[j - 1], j))
        if not heap or -heap[0][0] < x:
            served.append(0)  # viz: refuse
            continue
        water, j = heapq.heappop(heap)
        left = -water - x
        served.append(j)  # viz: give
        if left <= r:
            away.append((i + T + 1, j))
        else:
            heapq.heappush(heap, (-left, j))
    return served


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, r, T = data[:4]
    print(*serve_requests(r, T, data[4:4 + m], data[4 + m:4 + m + n]))


import heapq
from collections import deque

main()
