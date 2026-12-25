import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[:3]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        near[u].append((v, w, 4 * i))
        near[v].append((u, w, 4 * i + 2))
    best = [10 ** 18] * (4 * m + 4)
    heap = [(0, 1, p == 1, -1, -1)]
    while heap:
        d, at, has, came, state = heapq.heappop(heap)
        if at == n and has:
            print(d)
            return
        if state >= 0 and d > best[state]:
            continue
        for to, w, base in near[at]:
            if base // 4 != came:
                nxt = has or to == p
                if d + w < best[base + nxt]:
                    best[base + nxt] = d + w
                    heapq.heappush(heap, (d + w, to, nxt, base // 4, base + nxt))
    print(-1)


import heapq
main()
