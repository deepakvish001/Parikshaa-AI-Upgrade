import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


n, m, kind, top, need = A[1], A[2], A[3], A[4], A[5]
if kind == "path":
    p = perm(n)
    es = [(p[i], p[i + 1]) for i in range(min(m, n - 1))]
    rng.shuffle(es)
else:
    es = edges(n, m, connected=(kind == "one"))
print(n, len(es), need)
if kind == "one" or need >= 10**9:
    print(*[rng.randint(top // 2, top) for _ in range(n)])
else:
    print(*arr(n, 0, top))
for a, b in es:
    print(a, b)
