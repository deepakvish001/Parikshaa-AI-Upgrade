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


n, m, kind = A[1], A[2], A[3]
if kind == "ring":
    es = {(i, i % n + 1) for i in range(1, n + 1)}
    while len(es) < m:
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        if b - a < 2:
            continue
        es.add((a, b))
    es = sorted(es)
    rng.shuffle(es)
elif kind == "back":
    seen = set()
    while len(seen) < min(m - 1, n * (n - 1) // 2 - 1):
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        seen.add((a, b))
    es = sorted(seen)
    es.append((n, 1))
    rng.shuffle(es)
elif kind == "dag":
    es = list({(min(u, v), max(u, v)) for u, v in edges(n, m)})
    es.sort()
    rng.shuffle(es)
else:
    es = edges(n, m, False, True)
print(n, len(es))
for u, v in es:
    print(u, v)
