import sys

data = list(map(int, sys.stdin.read().split()))
n, m, k = data[:3]
after = [[] for _ in range(n + 1)]
for i in range(m):
    u, v, c = data[3 + 3 * i:6 + 3 * i]
    after[u].append((v, c))
best = {1: (0, 10**9)}
queue = [1]
for x in queue:
    d, width = best[x]
    for y, c in after[x]:
        if y not in best:
            best[y] = (d + 1, min(width, c))
            queue.append(y)
if n not in best:
    print(-1)
else:
    d, width = best[n]
    print(d + (k + width - 1) // width - 1)
