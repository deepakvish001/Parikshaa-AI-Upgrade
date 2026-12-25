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
if kind in ("layers", "diamonds"):
    # layers: many shortest routes, ferries inside a layer and dead ends behind b.
    # diamonds: a chain of squares, so the number of shortest routes doubles at every square.
    p = perm(n)
    es = []
    if kind == "layers":
        w = 3
        rows = [[p[0]]] + [p[i : i + w] for i in range(1, min(n - w, m // 11 * w), w)]
        for i in range(len(rows) - 1):
            es += [(x, y) if rng.random() < 0.5 else (y, x) for x in rows[i] for y in rows[i + 1]]
            es += [(rows[i + 1][t], rows[i + 1][t + 1]) for t in range(len(rows[i + 1]) - 1)]
        a, b = p[0], rows[-4][1]
        es = es[: m]
    else:
        i = 0
        while i + 3 < n and len(es) + 4 <= m:
            s, x, y, t = p[i : i + 4]
            es += [(s, x), (y, s), (x, t), (t, y)]
            i += 3
        a, b = p[0], p[i]
    rng.shuffle(es)
elif kind in ("same", "split"):
    # same: a equals b. split: two networks, a in one and b in the other.
    p = perm(n)
    h = n // 2
    es = []
    for part in (p[:h], p[h:]):
        es += [(part[i], part[rng.randint(0, i - 1)]) for i in range(1, len(part))]
    es = es[: m]
    rng.shuffle(es)
    a, b = (p[0], p[0]) if kind == "same" else (p[0], p[-1])
elif kind == "path":
    p = perm(n)
    es = [(p[i], p[i + 1]) for i in range(min(m, n - 1))]
    rng.shuffle(es)
    a, b = p[0], p[-1]
else:
    es = edges(n, m, connected=(kind == "one"))
    a, b = rng.randint(1, n), rng.randint(1, n)
    if kind == "one" and n > 1:
        a, b = rng.sample(range(1, n + 1), 2)
print(n, len(es), a, b)
for x, y in es:
    print(x, y)
