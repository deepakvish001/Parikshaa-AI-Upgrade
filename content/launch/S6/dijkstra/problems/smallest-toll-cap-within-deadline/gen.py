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
#   exact: the only route takes exactly T minutes
#   short: T is one minute less than the only route needs, print -1
#   multi: between two towns a quick road with a high toll beside a slow road with a low one
if A[3] in ('stale', 'exact', 'short', 'multi'):
    n, m, kind = A[1], A[2], A[3]
    if kind == "stale":
        n, raw = stale(n, m)
        es = [(u, v, w, 1) for u, v, w in raw]
        limit = 10**11
    elif kind == "multi":
        es = []
        for i in range(1, n):
            es.append((i, i + 1, 1, rng.randint(10**8, 10**9)))
            es.append((i, i + 1, 100, rng.randint(1, 10**6)))
        es = es[:m]
        limit = 100 * (n - 1) // 2
    else:
        es = [(i, i + 1, rng.randint(9 * 10**5, 10**6), rng.randint(1, 10**9)) for i in range(1, n)]
        limit = sum(e[2] for e in es) - (kind == "short")
    rng.shuffle(es)
    print(n, len(es), limit)
    for e in es:
        print(*e)
    sys.exit()


n, m, kind, top, slack = A[1], A[2], A[3], A[4], A[5]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
    print(n, len(es), 10**11)
    for u, v in es:
        print(u, v, rng.randint(1, top), u)
else:
    es = edges(n, m, kind == "joined")
    print(n, len(es), rng.randint(1, top * slack))
    for u, v in es:
        print(u, v, rng.randint(1, top), rng.randint(1, 10**9 if n > 100 else 20))
