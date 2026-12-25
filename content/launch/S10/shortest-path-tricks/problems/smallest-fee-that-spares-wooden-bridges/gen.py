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


kind = A[1]
n = A[2]
m = A[3]
top = A[4]
if kind in ("random", "ties", "allwood", "nowood", "zero", "big", "cut"):
    e = edges(n, min(m, n * (n - 1) // 2), kind != "cut" and m >= n - 1)
    rows = []
    for u, v in e:
        w = 1 if kind == "allwood" else 0 if kind == "nowood" else rng.randint(0, 1)
        length = rng.randint(1, top) if kind != "ties" else rng.choice([1, 2])
        rows.append((u, v, length, w))
    k = 0 if kind == "zero" else rng.randint(0, 3)
elif kind == "ladder":
    # two routes per block: a short wooden one and a long stone one
    rows = []
    node = 1
    blocks = (n - 1) // 3
    for b in range(blocks):
        a, c, nxt = node + 1, node + 2, node + 3
        gap = rng.randint(1, top)
        rows += [(node, a, 1, 1), (a, nxt, 1, 1), (node, c, gap, 0), (c, nxt, gap, 0)]
        node = nxt
    n = node
    k = max(0, blocks * 2 - 2 * rng.randint(1, max(1, blocks // 2)))
elif kind == "onegap":
    # the only way to avoid the bridge is a very long stone road
    rows = [(i, i + 1, top, 0) for i in range(1, n)]
    rows.append((1, n, 1, 1))
    k = 0
else:
    # a path of bridges and stone shortcuts with equal totals
    rows = []
    for i in range(1, n):
        rows.append((i, i + 1, top, 1))
        rows.append((i, i + 1, top + (rng.randint(0, 5) if kind == "tiepath" else 0), 0))
    k = rng.randint(0, n - 1) if kind == "tiepath" else A[5]
    rows = rows[: 8000]
print(n, len(rows), min(k, n))
for r in rows:
    print(*r)
