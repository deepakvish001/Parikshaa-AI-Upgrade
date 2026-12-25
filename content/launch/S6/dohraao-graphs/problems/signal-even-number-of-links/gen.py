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


n, m, top, kind = A[1], A[2], A[3], A[4]
if kind == "line":
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
elif kind == "two":
    # a bipartite network: even walks reach only one side
    e = [(2 * rng.randint(1, n // 2) - 1, 2 * rng.randint(1, n // 2)) for _ in range(m)]
else:
    e = edges(n, m, kind == "conn")
print(n, len(e))
for u, v in e:
    print(u, v, rng.randint(1, top))
