import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, hi, kind = A[1], A[2], A[3], A[4]
edges = []
if kind == "ladder":
    for i in range(1, n):
        edges.append((i, i + 1))
        edges.append((i, i + 1))
else:
    for _ in range(m):
        u = rng.randint(1, n - 1)
        v = rng.randint(u + 1, min(n, u + (3 if kind == "near" else n)))
        edges.append((u, v))
rng.shuffle(edges)
print(n, len(edges))
for u, v in edges:
    print(u, v, rng.randint(1, hi))
