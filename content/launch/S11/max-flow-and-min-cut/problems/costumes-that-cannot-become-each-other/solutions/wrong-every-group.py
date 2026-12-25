import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
reach = [[False] * n for _ in range(n)]
for i in range(m):
    reach[data[2 + 2 * i] - 1][data[3 + 2 * i] - 1] = True
for k in range(n):
    for i in range(n):
        for j in range(n):
            if reach[i][k] and reach[k][j]:
                reach[i][j] = True
best = []
for mask in range(1, 1 << n):
    group = [i for i in range(n) if mask >> i & 1]
    if len(group) > len(best) and not any(reach[i][j] for i in group for j in group):
        best = group
print(len(best))
print(*[i + 1 for i in best])
