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
k = rng.choice([0, 1, 2, 3, 10]) if kind != "ladder" else 10
es = []
runs = []
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
    runs = [n]
    k = rng.choice([10, 9]) if n <= 11 else 10
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 1 else []
    runs = [rng.randint(1, n)]
elif kind == "loops":
    for s in range(1, n + 1, 3):
        g = list(range(s, min(s + 3, n + 1)))
        if len(g) > 1:
            es += [(g[i], g[(i + 1) % len(g)]) for i in range(len(g))]
        if s + 3 <= n:
            es.append((g[-1], s + 3))
        if s + 6 <= n and rng.random() < 0.3:
            es.append((s, s + 6))
    runs = [rng.randint(max(1, n - 8), n)]
elif kind == "ladder":
    for i in range(1, n):
        es.append((i, i + 1))
        if i + 2 <= n:
            es.append((i, i + 2))
    runs = [n]
elif kind == "back":
    es = [(i, i + 1) for i in range(1, n)] + ([(n, 1)] if n > 1 else [])
    runs = [rng.randint(1, n)]
else:
    es = edges(n, rng.randint(0, min(2 * n, 60000)), directed=True)
    runs = rng.sample(range(1, n + 1), rng.randint(1, max(1, n // 3)))
big = 10**9 if kind in ("path", "ring", "ladder") else rng.choice([1, 9, 10**9])
crates = [rng.randint(0, big) for _ in range(n)]
name = [1] + rng.sample(range(2, n + 1), n - 1)
print(n, len(es), k, len(runs))
place = [0] * n
for i in range(n):
    place[name[i] - 1] = crates[i]
print(*place)
print(*[name[x - 1] for x in runs])
for u, v in es:
    print(name[u - 1], name[v - 1])
