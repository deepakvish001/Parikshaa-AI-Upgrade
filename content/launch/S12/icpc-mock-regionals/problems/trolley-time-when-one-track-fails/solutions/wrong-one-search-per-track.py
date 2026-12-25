import sys
import heapq

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
near = [[] for _ in range(n + 1)]
for i in range(m):
    u, v, w = data[2 + 3 * i:5 + 3 * i]
    near[u].append((v, w, i))
    near[v].append((u, w, i))

def run(shut):
    dist = {1: 0}
    used = {}
    heap = [(0, 1)]
    while heap:
        d, x = heapq.heappop(heap)
        if d > dist[x]:
            continue
        for y, w, i in near[x]:
            if i != shut and (y not in dist or d + w < dist[y]):
                dist[y] = d + w
                used[y] = (i, x)
                heapq.heappush(heap, (d + w, y))
    return dist.get(n, -1), used

base, used = run(-1)
answer = [base] * m
x = n
while base >= 0 and x != 1:
    i, x = used[x]
    answer[i] = run(i)[0]
print(*answer)
