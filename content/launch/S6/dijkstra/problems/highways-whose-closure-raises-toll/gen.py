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


# Args: seed then the sizes read below; kind (A[3]) may also be one of
#   multi: a line where many stretches have two highways, equal or dearer
#   diamonds: equal two-way rings joined by single highways, very many cheapest routes
#   skips: long highways as cheap as the stretch of line they pass over
if A[3] in ('multi', 'diamonds', 'skips'):
    n, m, kind = A[1], A[2], A[3]
    if kind == "multi":
        es = []
        for i in range(1, n):
            w = rng.randint(1, 10**6 - 1)
            es.append((i, i + 1, w))
            r = rng.random()
            if r < 0.6 and len(es) + n - i < m:
                es.append((i + 1, i, w if r < 0.3 else w + 1))
    elif kind == "diamonds":
        es, a = [], 1
        while a + 4 <= n:
            es += [(a, a + 1, 2), (a, a + 2, 2), (a + 1, a + 3, 2), (a + 2, a + 3, 2), (a + 3, a + 4, 7)]
            a += 4
        es += [(i, i + 1, 3) for i in range(a, n)]
        es = es[:m]
    else:
        w = [rng.randint(1, 1000) for _ in range(1, n)]
        es = [(i, i + 1, w[i - 1]) for i in range(1, n)]
        a = 1
        while a + 8 <= n and len(es) < m:
            b = a + rng.randint(2, 6)
            es.append((a, b, sum(w[a - 1:b - 1])))
            a = b + rng.randint(0, 2)
    rng.shuffle(es)
    print(n, len(es))
    for u, v, w in es:
        print(u, v, w)
    sys.exit()


n, m, kind, top = A[1], A[2], A[3], A[4]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
else:
    es = edges(n, m, kind == "joined")
print(n, len(es))
for u, v in es:
    print(u, v, rng.randint(1, top))
