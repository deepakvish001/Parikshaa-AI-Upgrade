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
rows = []
if kind in ("random", "unit", "dense", "cut"):
    e = edges(n, m, kind != "cut" and m >= n - 1)
    rows = [(u, v, 1 if kind == "unit" else rng.randint(1, top)) for u, v in e]
elif kind == "multi":
    base = edges(n, n - 1, True)
    pool = base * (m // len(base) + 1)
    rows = [(u, v, rng.randint(1, top)) for u, v in pool[:m]]
elif kind == "line":
    # a long line where every step has one spare road more than the gates
    for i in range(1, n):
        for _ in range(k + 1):
            rows.append((i, i + 1, rng.randint(max(1, top - 9), top)))
elif kind == "spend":
    # several villages in a row, each with good roads and bad ones
    for i in range(1, n):
        for c in range(k + 1):
            cheap = c <= rng.randint(0, k)
            rows.append((i, i + 1, rng.randint(1, 3) if cheap else rng.randint(top // 2, top)))
elif kind == "fan":
    # village 1 has many ways, each through its own middle village
    for v in range(2, n):
        rows.append((1, v, rng.randint(1, top)))
        for _ in range(rng.randint(1, k + 1)):
            rows.append((v, n, rng.randint(1, top)))
else:
    # one road too few somewhere on a long line
    weak = rng.randint(1, n - 1)
    for i in range(1, n):
        for _ in range(k if i == weak else k + 1):
            rows.append((i, i + 1, top))
rows = rows[: 10000]
rng.shuffle(rows)
print(n, len(rows), k)
for r in rows:
    print(*r)
