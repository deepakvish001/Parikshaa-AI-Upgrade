import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, big = A[1], A[2], A[3], A[4]
w = lambda lo=1, hi=None: rng.randint(lo, max(lo, hi or big))
rows = []


def add(u, v, t):
    if u != v and len(rows) < m:
        rows.append((u, v, t) if rng.random() < 0.5 else (v, u, t))


if kind == "line":
    # one long cheap line with detour trails of growing length
    for v in range(1, n):
        add(v, v + 1, w(1, 3))
    while len(rows) < m:
        u = rng.randint(1, n)
        v = min(n, u + rng.randint(1, max(2, n // 10)))
        add(u, v, w(big // 2))
        if u == v:
            add(1, n, big)
elif kind == "twins":
    for v in range(2, n + 1):
        u = rng.randint(max(1, v - 3), v - 1)
        add(u, v, w())
        add(u, v, w())
    while len(rows) < m:
        add(rng.randint(1, n), rng.randint(1, n), w())
elif kind == "two-roads":
    # a short road with poor detours and a longer road with good ones
    half = n // 2
    a = [1] + list(range(2, half + 1)) + [n]
    b = [1] + list(range(half + 1, n)) + [n]
    for x, y in zip(a, a[1:]):
        add(x, y, w(1, 2))
    for x, y in zip(b, b[1:]):
        add(x, y, 3)
        add(x, y, w(3, 4))
    while len(rows) < m:
        add(rng.choice(a), rng.choice(b), w(big // 2))
elif kind == "ladder":
    half = n // 2
    for v in range(1, half):
        add(2 * v - 1, 2 * v + 1, w())
        add(2 * v, 2 * v + 2, w())
    for v in range(1, half + 1):
        add(2 * v - 1, 2 * v, w(1, big // 3 or 1))
    if n % 2:
        add(n, n - 1, w())
        add(n, n - 2, w())
    while len(rows) < m:
        u = rng.randint(1, n)
        add(u, min(n, u + rng.randint(1, 5)), w())
elif kind == "bridge":
    cut = max(1, n // 2)
    for v in range(2, cut + 1):
        add(rng.randint(max(1, v - 4), v - 1), v, w())
    add(cut, cut + 1, w())
    for v in range(cut + 2, n + 1):
        add(rng.randint(max(cut + 1, v - 4), v - 1), v, w())
    while len(rows) < m:
        side = rng.random() < 0.5
        lo, hi = (1, cut) if side else (cut + 1, n)
        if lo == hi:
            lo, hi = (cut + 1, n) if side else (1, cut)
        if lo == hi:
            add(cut, cut + 1, w()) if n == 2 else add(1, 1, 1)
            if n == 2:
                continue
        add(rng.randint(lo, hi), rng.randint(lo, hi), w())
elif kind == "loose":
    while len(rows) < m:
        add(rng.randint(1, n), rng.randint(1, n), w())
elif kind == "grid":
    side = int(n**0.5)
    for v in range(1, n + 1):
        if v % side and v < n:
            add(v, v + 1, w())
        if v + side <= n:
            add(v, v + side, w())
    while len(rows) < m:
        add(rng.randint(1, n), rng.randint(1, n), w(big // 2))
else:
    names = list(range(1, n + 1))
    rng.shuffle(names)
    for i in range(1, n):
        add(names[rng.randrange(i)], names[i], w())
    while len(rows) < m:
        add(rng.randint(1, n), rng.randint(1, n), w())
rng.shuffle(rows)
print(n, len(rows))
for row in rows:
    print(*row)
