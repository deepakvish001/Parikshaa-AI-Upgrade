import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w, g = data[2 + 4 * i:6 + 4 * i]
        near[u].append((v, w, g))
        near[v].append((u, w, g))
    done = [False] * (n + 1)
    heap = [(0, 0, 1)]
    while heap:
        d, low, u = heapq.heappop(heap)
        if done[u]:
            continue
        done[u] = True
        if u == n:
            print(d)
            return
        for v, w, g in near[u]:
            if not done[v]:
                heapq.heappush(heap, (d + max(0, g + low) + w, -g, v))
    print(-1)


import heapq

main()
