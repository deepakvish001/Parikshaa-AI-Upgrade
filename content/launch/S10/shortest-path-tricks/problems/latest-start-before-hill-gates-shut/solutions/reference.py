import sys


def latest_start(n, deadline, roads):
    # roads holds (u, v, len, open, close). Return the latest start minute, or -1.
    near = [[] for _ in range(n + 1)]
    for u, v, length, opens, closes in roads:
        near[u].append((v, length, opens, closes))
        near[v].append((u, length, opens, closes))
    late = [-1] * (n + 1)
    late[n] = deadline
    heap = [(-deadline, n)]
    while heap:
        key, v = heapq.heappop(heap)
        if -key < late[v]:
            continue
        for u, length, opens, closes in near[v]:
            leave = min(closes, late[v]) - length  # viz: road
            if leave >= opens and leave > late[u]:
                late[u] = leave
                heapq.heappush(heap, (-leave, u))
    return late[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, deadline = data[:3]
    roads = [tuple(data[3 + 5 * i:8 + 5 * i]) for i in range(m)]
    print(latest_start(n, deadline, roads))


import heapq
main()
