import sys
from itertools import product

# Brute force: try every way to give each paper one of its free days, keep the one with no clash.
data = sys.stdin.read().split()
n, k, m = int(data[0]), int(data[1]), int(data[2])
pos = 3
free = []
for _ in range(n):
    c = int(data[pos])
    free.append([int(d) for d in data[pos + 1:pos + 1 + c]])
    pos += 1 + c
edges = []
for _ in range(m):
    edges.append((int(data[pos]) - 1, int(data[pos + 1]) - 1))
    pos += 2
for days in product(*free):
    if all(days[u] != days[v] for u, v in edges):
        print(" ".join(map(str, days)))
        break
