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
big = 10**9 if kind in ("big", "chain") else rng.choice([0, 1, 3, 10])
es = []
if kind in ("chain", "path"):
    es = [(i, i + 1) for i in range(1, n)]
    runs = [1] if kind == "chain" else [rng.randint(1, n)]
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
    runs = [1]
elif kind == "cycle":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(1, 2)] * (n - 1)
    runs = [1]
elif kind == "arms":
    es = []
    for i in range(2, n + 1):
        es.append((1 if i <= 3 else i - 2, i))
    runs = [1]
elif kind == "dense":
    es = edges(n, min(n + n // 5, 40000), True) if n > 1 else []
    runs = [rng.randint(1, n)]
else:
    es = [(rng.randint(max(1, i - (3 if kind == "deep" else n)), i - 1), i) for i in range(2, n + 1)]
    extra = rng.randint(0, max(1, n // 4))
    for _ in range(extra):
        if n > 1 and len(es) < 40000:
            u, v = rng.sample(range(1, n + 1), 2)
            es.append(rng.choice([(u, v), es[rng.randrange(len(es))]]))
    runs = rng.sample(range(1, n + 1), rng.randint(1, min(n, 3)))
name = list(range(1, n + 1))
rng.shuffle(name)
plane = [big if kind == "chain" else rng.randint(0, big) for _ in range(n)]
print(n, len(es), len(runs))
print(*plane)
print(*[name[x - 1] for x in runs])
for u, v in es:
    print(name[u - 1], name[v - 1])
