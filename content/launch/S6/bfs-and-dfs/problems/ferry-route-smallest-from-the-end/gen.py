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
if kind == "path":
    p = list(range(2, n))
    rng.shuffle(p)
    p = [1] + p + ([n] if n > 1 else [])
    es = [(p[i], p[i + 1]) for i in range(min(m, n - 1))]
    rng.shuffle(es)
elif kind == "ropes":
    # W separate routes of the same length between island 1 and island n
    W = A[4]
    inner = list(range(2, n))
    rng.shuffle(inner)
    size = len(inner) // W
    es = []
    for r in range(W):
        row = [1] + inner[r * size : (r + 1) * size] + [n]
        es += list(zip(row, row[1:]))
    rng.shuffle(es)
    es = es[:m]
elif kind == "decoy":
    # a route through small numbers is one ride longer than the route through large numbers
    half = (n - 3) // 2
    small = list(range(2, half + 3))
    large = list(range(n - half, n))
    rng.shuffle(small)
    rng.shuffle(large)
    es = []
    for row in ([1] + small + [n], [1] + large + [n]):
        es += list(zip(row, row[1:]))
    rng.shuffle(es)
elif kind == "split":
    # two networks, island 1 in one and island n in the other
    p = list(range(2, n))
    rng.shuffle(p)
    h = len(p) // 2
    es = []
    for part in ([1] + p[:h], p[h:] + [n]):
        es += [(part[i], part[rng.randint(0, i - 1)]) for i in range(1, len(part))]
    es = es[:m]
    rng.shuffle(es)
elif kind == "layers":
    # layers of width W between island 1 and island n: many shortest routes
    W = A[4]
    inner = list(range(2, n))
    rng.shuffle(inner)
    rows = [[1]] + [inner[i:i + W] for i in range(0, len(inner), W)] + [[n]]
    es = set()
    for a, b in zip(rows, rows[1:]):
        for y in b:
            es.add((rng.choice(a), y))
        for x in a:
            es.add((x, rng.choice(b)))
    es = list(es)
    for a, b in zip(rows, rows[1:]):
        for _ in range(W):
            e = (rng.choice(a), rng.choice(b))
            if len(es) < m and e not in es[-4 * W:] and e not in es[:0]:
                es.append(e)
    es = list(set(es))
    rng.shuffle(es)
    es = es[:60000]
else:
    es = edges(n, m, connected=(kind == "one"))
print(n, len(es))
for a, b in es:
    print(a, b)
