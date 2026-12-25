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


def stale(n, m):
    # town 1 reaches a busy town by k ways, each found cheaper than the one before,
    # so a search that does not skip old heap entries scans its d roads k times
    k = min((n - 2) // 2, m // 3)
    d = k
    hub = k + 2
    es = [(1, i + 1, i) for i in range(1, k + 1)]
    es += [(i + 1, hub, 2 * (k - i) + 1) for i in range(1, k + 1)]
    es += [(hub, hub + j, rng.randint(1, 9)) for j in range(1, d + 1)]
    return hub + d, es


# Args: seed then the sizes read below; kind (A[3]) may also be one of
#   stale: old heap entries make a careless search very slow
#   big: a long line with late convoys, the minute passes 32 bits
#   exact: every convoy leaves just as he arrives
#   multi: many highways between the same two cities with different timetables
if A[3] in ('stale', 'big', 'exact', 'multi'):
    n, m, kind = A[1], A[2], A[3]
    if kind == "stale":
        n, raw = stale(n, m)
        es = [(u, v, w, 0, 1) for u, v, w in raw]
    elif kind == "big":
        es = [(i, i + 1, 10**6, 10**6, rng.randint(10**5, 10**6)) for i in range(1, n)]
    elif kind == "exact":
        es, now = [], 0
        for i in range(1, n):
            t = rng.randint(1, 50)
            p = rng.randint(30, 1000)
            es.append((i, i + 1, t, now % p, p))
            now += t
    else:
        es = [(i, i + 1, rng.randint(1, 100), rng.randint(0, 10**6), rng.randint(1, 1000))
              for i in range(1, n) for _ in range(5)][:m]
        rng.shuffle(es)
    print(n, len(es))
    for e in es:
        print(*e)
    sys.exit()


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
