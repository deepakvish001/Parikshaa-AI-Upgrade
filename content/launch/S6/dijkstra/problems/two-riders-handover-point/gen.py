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
#   big: riders at the two ends of a long line of largest minutes, the minute passes 32 bits
#   ties: many points give the same minute and the numbers are shuffled
#   apart: the second rider cannot reach the others
if A[3] in ('stale', 'big', 'ties', 'apart'):
    n, m, kind = A[1], A[2], A[3]
    if kind == "stale":
        n, es = stale(n, m)
        a, b, c = 1, 1, n
    elif kind == "big":
        es = [(i, i + 1, 10**6) for i in range(1, n)]
        a, b, c = 1, 1, n
    elif kind == "ties":
        p = rng.sample(range(1, n + 1), n)
        es = [(p[i], p[i + 1], 4) for i in range(n - 1)]
        a, b, c = p[0], p[n // 3], p[-1]
    else:
        es = [(i, i + 1, rng.randint(1, 100)) for i in range(1, n - 1)]
        a, b, c = 1, n, n // 2
    rng.shuffle(es)
    print(n, len(es))
    print(a, b, c)
    for u, v, w in es:
        print(u, v, w)
    sys.exit()


n, m, kind, top = A[1], A[2], A[3], A[4]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
    a, b, c = 1, 1, n
else:
    es = edges(n, m, kind == "joined")
    a, b, c = rng.randint(1, n), rng.randint(1, n), rng.randint(1, n)
print(n, len(es))
print(a, b, c)
for u, v in es:
    print(u, v, rng.randint(1, top))
