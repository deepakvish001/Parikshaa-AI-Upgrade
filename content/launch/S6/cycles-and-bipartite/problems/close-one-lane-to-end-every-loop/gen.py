# Args: seed n m kind. kind: random, dag, ringlast, tworings, longring, shared,
# island (the only loop cannot be reached from point 1), triple (three loops share lanes pairwise, none in all).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, m, kind = A[1], A[2], A[3]
if kind == "dag":
    es = edges(n, m, False, True)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))
elif kind == "ringlast":
    k = max(2, n // 50)
    base = n - k
    es = edges(base, m, False, True)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))[: m - k - 1]
    es += [(1, base + 1)]
    es += [(base + i, base + i % k + 1) for i in range(1, k + 1)]
elif kind == "tworings":
    base = n - 4
    es = edges(base, m, False, True)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))[: m - 6]
    es += [(1, base + 1), (1, base + 3), (base + 1, base + 2), (base + 2, base + 1), (base + 3, base + 4), (base + 4, base + 3)]
elif kind == "longring":
    ring = [(i, i + 1) for i in range(1, n)] + [(n, 1)]
    seen = set(ring)
    extra = []
    for _ in range(m - n):
        u, v = sorted(rng.sample(range(1, n + 1), 2))
        if (u, v) not in seen:
            seen.add((u, v))
            extra.append((u, v))
    es = extra + ring
elif kind == "shared":
    p = perm(n)
    es = [(p[i], p[(i + 1) % n]) for i in range(n)]
    seen = set(es)
    for _ in range(m - n):
        u, v = rng.sample(range(1, n + 1), 2)
        if (u, v) not in seen:
            seen.add((u, v))
            es.append((u, v))
    rng.shuffle(es)
elif kind == "island":
    base = n - 60
    es = edges(base, m, False, True)
    es = list(dict.fromkeys((min(u, v), max(u, v)) for u, v in es))[: m - 90]
    es += [(base + i, base + i % 60 + 1) for i in range(1, 61)]
    es += [(base + i, rng.randint(1, base)) for i in range(1, 31)]
    rng.shuffle(es)
elif kind == "triple":
    p = perm(n)
    s = n // 10
    es = [(p[i], p[(i + 1) % n]) for i in range(n)]
    es += [(p[4 * s], p[0]), (p[8 * s], p[3 * s]), (p[s], p[6 * s])]
    rng.shuffle(es)
else:
    es = edges(n, m, False, True)
es = es[:20000]
print(n, len(es))
for u, v in es:
    print(u, v)
