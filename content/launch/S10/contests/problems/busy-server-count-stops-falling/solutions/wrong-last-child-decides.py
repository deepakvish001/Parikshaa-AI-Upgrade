import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
to = [0] + data[1:]
pointed = [0] * (n + 1)
for v in range(1, n + 1):
    pointed[to[v]] += 1
stack = [v for v in range(1, n + 1) if pointed[v] == 0]
depth = [0] * (n + 1)
best = 0
left = n
while stack:
    v = stack.pop()
    left -= 1
    best = max(best, depth[v] + 1)
    u = to[v]
    depth[u] = depth[v] + 1
    pointed[u] -= 1
    if pointed[u] == 0:
        stack.append(u)
print(best, left)
