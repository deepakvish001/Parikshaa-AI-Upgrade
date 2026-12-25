import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
near = [[] for _ in range(n + 1)]
for i in range(m):
    u, v, l, r = data[2 + 4 * i: 6 + 4 * i]
    near[u].append((v, l, r))
    near[v].append((u, l, r))
import heapq
done = [False] * (n + 1)
heap = [(-10**9, 1, 1, 10**9)]
answer = 0
while heap:
    _, at, low, high = heapq.heappop(heap)
    if done[at]:
        continue
    done[at] = True
    if at == n:
        answer = high - low + 1
        break
    for to, l, r in near[at]:
        a, b = max(low, l), min(high, r)
        if not done[to] and a <= b:
            heapq.heappush(heap, (-(b - a + 1), to, a, b))
print(answer)
