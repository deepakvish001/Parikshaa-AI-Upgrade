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


n, m, kind, top = A[1], A[2], A[3], A[4]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
else:
    es = edges(n, m, False, True)
    if kind == "joined":
        es += [(i, i + 1) for i in range(1, n) if rng.random() < 0.7]
        es = es[-m:] if len(es) > m else es
        rng.shuffle(es)
print(n, len(es))
for u, v in es:
    print(u, v, rng.randint(1, top), rng.randint(0, top), rng.randint(1, top))
