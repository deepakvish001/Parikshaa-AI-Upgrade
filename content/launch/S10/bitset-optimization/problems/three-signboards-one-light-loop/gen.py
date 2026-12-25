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


n, kind = A[1], A[2]
limit = 60000
if kind == "bipartite":
    half = n // 2
    seen = set()
    target = min(limit, half * (n - half))
    while len(seen) < target:
        seen.add((rng.randint(1, half), rng.randint(half + 1, n)))
    es = sorted(seen)
    rng.shuffle(es)
    cost = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "complete":
    es = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)][:limit]
    cost = [rng.randint(1, 20) for _ in range(n)]
elif kind == "costly":
    es = [(1, 2), (2, 3), (1, 3)]
    es += [(i, i + 1) for i in range(3, n)]
    cost = [10**9 - rng.randint(0, 5) for _ in range(n)]
elif kind == "cheapwire":
    es = [(1, 2), (1, 3), (2, 3), (4, 5), (5, 6), (4, 6)]
    cost = [1, 1, 10**8, 100, 100, 100] + [rng.randint(10**8, 10**9) for _ in range(n - 6)]
    es += [(i, i + 1) for i in range(7, n)]
elif kind == "late":
    half = (n - 3) // 2
    seen = set()
    target = min(limit - 3, half * (n - 3 - half))
    while len(seen) < target:
        seen.add((rng.randint(1, half), rng.randint(half + 1, n - 3)))
    es = sorted(seen) + [(n - 2, n - 1), (n - 1, n), (n - 2, n)]
    cost = [rng.randint(1, 1000) for _ in range(n - 3)] + [10**9] * 3
else:
    total = n * (n - 1) // 2
    m = min(limit, rng.randint(0, total)) if kind == "random" else min(limit, total * 3 // 4)
    if kind == "sparse":
        m = min(limit, n)
    es = edges(n, m, False, False)
    top = 9 if n <= 20 else 10**9
    cost = [rng.randint(1, top) for _ in range(n)]
print(n, len(es))
print(*cost)
for e in es:
    print(*e)
