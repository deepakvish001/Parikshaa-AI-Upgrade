import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[:3]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        near[u].append((v, w, i))
        near[v].append((u, w, i))
    best = {}
    heap = [(0, 1, -1, p == 1)]
    while heap:
        d, at, came, has = heapq.heappop(heap)
        if at == n and has:
            print(d)
            return
        if (at, came, has) in best:
            continue
        best[(at, came, has)] = d
        for to, w, i in near[at]:
            if i != came:
                heapq.heappush(heap, (d + w, to, i, has or to == p))
    print(-1)


import heapq
main()
