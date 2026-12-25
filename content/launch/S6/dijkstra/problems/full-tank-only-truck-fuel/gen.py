import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


# Args: seed then the sizes read below; kind (A[4]) may also be one of
#   tight: roads of exactly the tank size, next to short cuts one litre too long
#   detour: a long costly line with a cheap pump one short road beside every fifth city
#   pumps: short roads and very unequal prices, so the fill in a dear city must be weighed
if A[4] in ('tight', 'detour', 'pumps'):
    n, m, kind = A[1], A[2], A[4]
    cap = A[3]
    if kind == "tight":
        price = [rng.randint(1, 1000) for _ in range(n)]
        es = [(i, i + 1, cap) for i in range(1, n)]
        es += [(i, i + 2, cap + 1) for i in range(1, n - 1)]
    elif kind == "detour":
        line = n * 4 // 5
        price = [1000] * n
        es = [(i, i + 1, cap // 3) for i in range(1, line - 1)] + [(line - 1, n, cap // 3)]
        for j, city in enumerate(range(line, n)):
            price[city - 1] = rng.randint(1, 5)
            es.append((min(1 + 5 * j, line - 1), city, 1))
    else:
        price = [rng.choice([1, 2, 1000]) for _ in range(n)]
        es = [(i, i + 1, rng.randint(1, cap // 2)) for i in range(1, n)]
        es += [(i, i + 2, rng.randint(cap // 2, cap)) for i in range(1, n - 1)]
    es = es[:m]
    rng.shuffle(es)
    print(n, len(es), cap)
    print(*price)
    for u, v, w in es:
        print(u, v, w)
    sys.exit()


n, m, cap, kind, top = A[1], A[2], A[3], A[4], A[5]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
else:
    es = edges(n, m, kind == "joined")
print(n, len(es), cap)
print(*arr(n, 1, 1000))
for u, v in es:
    print(u, v, rng.randint(1, top))
