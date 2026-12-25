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
k = A[4]
top = A[5]
ready = A[6]
rows = []
homes = None
if kind in ("random", "unit", "cut", "same", "dense"):
    e = edges(n, m, kind != "cut" and m >= n - 1)
    rows = [(u, v, 1 if kind == "unit" else rng.randint(1, top)) for u, v in e]
    if kind == "same":
        homes = [rng.randint(1, n)] * k
elif kind == "cycle":
    rows = [(i, i % n + 1, rng.randint(1, top)) for i in range(1, n + 1)]
elif kind == "multi":
    base = edges(n, n - 1, True)
    rows = [(u, v, rng.randint(1, top)) for u, v in base]
    rows += [(u, v, rng.randint(1, top)) for u, v in (base * 3)[:max(0, m - len(base))]]
elif kind == "ring":
    # one big ring with the shepherds spread around it
    rows = [(i, i % n + 1, top) for i in range(1, n + 1)]
    homes = [1 + i * n // k for i in range(k)]
elif kind == "line":
    rows = [(i, i + 1, top) for i in range(1, n)]
    homes = [1, n] + [rng.randint(1, n) for _ in range(k)]
    homes = homes[:k]
else:
    # a grid of roads
    side = max(2, int(n ** 0.5))
    n = side * side
    for i in range(side):
        for j in range(side):
            v = i * side + j + 1
            if j + 1 < side:
                rows.append((v, v + 1, rng.randint(max(1, top - 9), top)))
            if i + 1 < side:
                rows.append((v, v + side, rng.randint(max(1, top - 9), top)))
    homes = ([1, side, n - side + 1, n] + [rng.randint(1, n) for _ in range(k)])[:k]
if homes is None:
    homes = [rng.randint(1, n) for _ in range(k)]
rng.shuffle(rows)
rows = rows[: 8000]
print(n, len(rows), k)
for r in rows:
    print(*r)
for h in homes:
    print(h, rng.randint(0, ready))
