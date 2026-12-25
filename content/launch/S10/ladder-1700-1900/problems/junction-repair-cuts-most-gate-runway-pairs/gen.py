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
es = []
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(1, 2)] * (n - 1)
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
elif kind == "beads":
    for s in range(1, n - 1, 2):
        es += [(s, s + 1), (s + 1, s + 2), (s + 2, s)]
elif kind == "parts":
    es = [(i, i + 1) for i in range(1, n) if i % 4 != 0]
elif kind == "full":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "alone":
    es = []
else:
    es = edges(n, min(50000, rng.randint(n // 2, n + n // 2)), rng.random() < 0.5)
es = es[:50000]
p = rng.choice([0.2, 0.5, 0.9])
if kind in ("full", "path"):
    p = 1.0
gates = [1 if rng.random() < p else 0 for _ in range(n)]
runs = [1 if rng.random() < p else 0 for _ in range(n)]
name = list(range(1, n + 1))
rng.shuffle(name)
g2, r2 = [0] * n, [0] * n
for i in range(n):
    g2[name[i] - 1], r2[name[i] - 1] = gates[i], runs[i]
print(n, len(es))
print(*g2)
print(*r2)
for u, v in es:
    print(name[u - 1], name[v - 1])
