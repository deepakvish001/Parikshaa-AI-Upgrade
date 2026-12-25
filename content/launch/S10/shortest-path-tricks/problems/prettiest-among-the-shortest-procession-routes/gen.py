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
rows = []
if kind in ("random", "unit", "two", "cut", "big"):
    e = edges(n, m, kind != "cut" and m >= n - 1)
    for u, v in e:
        length = 1 if kind == "unit" else rng.randint(1, 3)
        if kind == "big":
            length = rng.choice([10**9, 10**9 - 1])
        view = rng.choice([1, top]) if kind == "two" else rng.randint(1, top)
        rows.append((u, v, length, view))
elif kind in ("diamonds", "long"):
    # a chain of diamonds: two ways of equal length through every block
    node = 1
    while node + 3 <= n:
        a, b, c = node + 1, node + 2, node + 3
        for x, y in ((node, a), (a, c), (node, b), (b, c)):
            rows.append((x, y, 10**9 if kind == "long" else 1, rng.randint(1, top)))
        node = c
    n = node
elif kind in ("ladders", "exact"):
    # one long way with many roads against one short way with few, same length
    mid = (n - 2) // 2
    path = [1] + list(range(2, 2 + mid)) + [n]
    for i, (x, y) in enumerate(zip(path, path[1:])):
        good = i % 2 == 0 if kind == "exact" else rng.random() < 0.45
        rows.append((x, y, 1, top if good else 1))
    other = [1] + list(range(2 + mid, n)) + [n]
    lo = len(path) - 1
    short = len(other) - 1
    for i, (x, y) in enumerate(zip(other, other[1:])):
        length = 1 if i < short - 1 else max(1, lo - short + 1)
        rows.append((x, y, length, top // 2 if rng.random() < 0.6 else 1))
else:
    # a path whose shortcuts look pretty but are longer by one
    for i in range(1, n):
        rows.append((i, i + 1, 2, rng.randint(1, top // 2)))
    for i in range(1, n - 1, 2):
        rows.append((i, i + 2, 5, top))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
