import sys

data = list(map(int, sys.stdin.read().split()))
n, k, m = data[:3]
cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
rest = data[3 + n * k:]
friends = [[] for _ in range(n)]
pairs = [rest[3 * i:3 * i + 3] for i in range(m)]
for u, v, w in pairs:
    friends[u - 1].append((v - 1, w))
    friends[v - 1].append((u - 1, w))
slot = [row.index(min(row)) for row in cost]
moved = True
while moved:
    moved = False
    for i in range(n):
        value = [cost[i][t] + sum(w * abs(t - slot[j]) for j, w in friends[i]) for t in range(k)]
        best = min(range(k), key=value.__getitem__)
        if value[best] < value[slot[i]]:
            slot[i] = best
            moved = True
print(sum(cost[i][slot[i]] for i in range(n)) + sum(w * abs(slot[u - 1] - slot[v - 1]) for u, v, w in pairs))
