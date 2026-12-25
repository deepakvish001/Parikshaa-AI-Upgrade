import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


kind, n = A[1], A[2]
big = rng.choice([3, 10, 10**9])
es = []
if kind == "path":
    es = [(i, i + 1, i) for i in range(1, n)]
elif kind == "back":
    es = [(i, i + 1, n - i) for i in range(1, n)]
elif kind == "star":
    es = [(1, i, rng.randint(1, big)) for i in range(2, n + 1)]
elif kind == "split":
    h = max(1, n // 2)
    es = [(i, i + 1, rng.randint(1, big)) for i in range(1, n) if i != h]
elif kind == "same":
    es = [(rng.randint(1, i - 1), i, 7) for i in range(2, n + 1)]
elif kind == "alone":
    es = []
else:
    es = [(u, v, rng.randint(1, big)) for u, v in edges(n, min(30000, rng.randint(0, 2 * n)), False)]
es = es[:30000]
rng.shuffle(es)
radar = [1 if rng.random() < rng.choice([0.2, 0.8]) else 0 for _ in range(n)]
if kind in ("path", "back"):
    radar = [1] * n
q = min(20000, n + 3)
name = list(range(1, n + 1))
rng.shuffle(name)
print(n, len(es), q)
col = [0] * n
for i in range(n):
    col[name[i] - 1] = radar[i]
print(*col)
for u, v, d in es:
    print(name[u - 1], name[v - 1], d)
total = sum(radar)
for _ in range(q):
    u, v = rng.randint(1, n), rng.randint(1, n)
    k = rng.choice([1, rng.randint(1, n), max(1, total), max(1, total // 2), min(n, total + 1)])
    print(u, v, k)
