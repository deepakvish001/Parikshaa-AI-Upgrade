import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
ways = sorted((data[2 + 4 * i: 6 + 4 * i] for i in range(m)), key=lambda w: -w[3])
near = [[] for _ in range(n + 1)]
answer = 0
for u, v, l, r in ways:
    near[u].append((v, l))
    near[v].append((u, l))
    worst = {1: 0}
    import heapq
    heap = [(0, 1)]
    while heap:
        d, at = heapq.heappop(heap)
        if d > worst[at]:
            continue
        for to, open_at in near[at]:
            new = max(d, open_at)
            if new < worst.get(to, 10**18):
                worst[to] = new
                heapq.heappush(heap, (new, to))
    if n in worst:
        answer = max(0, r - worst[n] + 1)
        break
print(answer)
