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


kind, n, m = A[1], A[2], A[3]
e = []


def add(u, v, w, g):
    e.append((u, v, w, g))


if kind in ("random", "zero", "two", "sparse", "bigw"):
    pairs = edges(n, m, connected=(kind != "sparse"))
    while len(pairs) < m:
        pairs.append((rng.randint(1, n), rng.randint(1, n)))
    for u, v in pairs:
        if kind == "random":
            add(u, v, rng.randint(0, 6), rng.randint(1, 10))
        elif kind == "zero":
            add(u, v, 0, rng.randint(1, 8))
        elif kind == "two":
            add(u, v, rng.randint(0, 3), rng.choice([2, 7]))
        elif kind == "bigw":
            add(u, v, rng.randint(9 * 10**8, 10**9), rng.randint(1, 10**9))
        else:
            add(u, v, rng.randint(0, 50), rng.randint(1, 50))
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1, rng.randint(10**9 - 5, 10**9), rng.randint(1, 10**9))
    rng.shuffle(e)
elif kind == "saw":
    for i in range(1, n):
        add(i, i + 1, 10**9, 10**9 if i % 2 else 1)
elif kind == "levels":
    # box 2 is busy; many cheap ways arrive at it with low levels, dearer ones with high levels
    k = max(2, m // 3)
    top = 10 * k
    for i in range(1, k + 1):
        add(1, 2, (k - i) * 3 + rng.randint(0, 2), i * 10)
    if n >= 3:
        for i in range(3, n):
            add(2, i, rng.randint(0, 5), rng.randint(1, top))
        add(2, n, 10**6, top)
        add(rng.randint(3, n) if n > 3 else 2, n, 10**6, top)
    e = e[:m]
elif kind == "ladder":
    # to leave box 2 cheaply the signal must climb high first, on a side loop
    mid = n - 1
    add(1, 2, 1, 1)
    for i in range(2, mid):
        add(i, i + 1, rng.randint(0, 3), rng.randint(1, 20))
    add(mid, n, 1, 10**6)
    add(1, n, 10**6 + rng.randint(-30, 30), 1)
    while len(e) < m:
        add(rng.randint(1, mid), rng.randint(1, mid), rng.randint(0, 9), rng.randint(1, 30))
elif kind == "hub":
    half = m // 2
    for i in range(half):
        add(1, 2, 0, i + 1)
    for i in range(m - half):
        add(2, 3 + i % max(1, n - 3), 10**9, rng.randint(1, half))
elif kind == "cut":
    pairs = edges(max(2, n - 1), m - 1, connected=True)
    for u, v in pairs:
        add(u, v, rng.randint(0, 9), rng.randint(1, 9))
    add(n, n, 1, 1)
e = e[:max(m, 0)]
print(n, len(e))
for row in e:
    print(*row)
