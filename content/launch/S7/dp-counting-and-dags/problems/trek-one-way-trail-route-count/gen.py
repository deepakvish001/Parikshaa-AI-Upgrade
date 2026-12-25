import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edges_list = []
if kind == "ladder":
    for i in range(1, n):
        edges_list += [(i, i + 1), (i, i + 1)]
    edges_list = edges_list[:100000]
else:
    m = A[3]
    for _ in range(m):
        u = rng.randint(1, n - 1)
        v = min(n, u + rng.randint(1, 3 if kind == "near" else n))
        edges_list.append((u, v))
rng.shuffle(edges_list)
print(n, len(edges_list))
for u, v in edges_list:
    print(u, v)
