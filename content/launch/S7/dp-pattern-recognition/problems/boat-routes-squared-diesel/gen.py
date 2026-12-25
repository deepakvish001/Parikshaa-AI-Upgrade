import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, hi, kind = A[1], A[2], A[3], A[4]
# Args: seed n m maxw kind. kind: any, near (short jumps), ladder (two channels per step),
# chain (one long route, listed backwards), fan (all routes through a middle point),
# island (most channels start at points that point 1 never reaches), ladderlisted (ladder
# listed backwards with the longest channels).
edges = []
if kind in ("chain", "fan", "island", "ladderlisted"):
    w = lambda: rng.randint(max(1, hi - 9), hi)
    if kind == "chain":
        edges = [(i, i + 1) for i in range(n - 1, 0, -1)]
    elif kind == "fan":
        mid = n // 2
        edges = [(1, i) for i in range(2, mid)] + [(i, mid) for i in range(2, mid)]
        edges += [(mid, i) for i in range(mid + 1, n)] + [(i, n) for i in range(mid + 1, n)]
    elif kind == "island":
        edges = [(1, n // 2)] + [(i, i + 1) for i in range(n // 2, n)]
        edges += [(i, rng.randint(n // 2, n)) for i in range(2, n // 2)]
        edges += [(i, i + 1) for i in range(2, n // 2 - 1)]
        rng.shuffle(edges)
    else:
        for i in range(n - 1, 0, -1):
            edges += [(i, i + 1), (i, i + 1)]
    print(n, len(edges))
    for u, v in edges:
        print(u, v, w())
    sys.exit()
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
