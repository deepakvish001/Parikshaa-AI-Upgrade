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
if kind == "line":
    links = [(i, i + 1, 1 if rng.random() < 0.7 else 0) for i in range(1, n)]
    x, y, z = 1, n, n // 2
else:
    if kind == "tree":
        e = edges(n, n - 1, True, False) if n > 1 else []
    else:
        m = min(m, n * (n - 1) // 2)
        e = edges(n, m, False, False) if n > 1 else []
    links = [(a, b, 1 if rng.random() < 0.6 else 0) for a, b in e]
    x, y, z = [rng.randint(1, n) for _ in range(3)]
print(n, len(links), x, y, z)
for a, b, w in links:
    print(a, b, w)
