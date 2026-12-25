import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "rand":
    n, m, g = A[2], A[3], A[4]
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    print(n, m)
    for _ in range(m):
        i, j = sorted(rng.sample(range(n), 2))
        print(order[i], order[j], rng.randint(-g, g))
else:
    n, g = A[2], A[3]
    edges = []
    for i in range(1, n):
        edges.append((i, i + 1, g))
        if i + 2 <= n:
            edges.append((i, i + 2, 2 * g))
    print(n, len(edges))
    for e in edges:
        print(*e)
