import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, top, far, topx, kind = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
km = [rng.randint(1, far) for _ in range(n)]


def due(x):
    # a gain that makes flyover i pay off near the grant x
    return lambda i: max(-top, min(top, -km[i] * x + rng.randint(-far, far)))


gain = [rng.randint(-top, top // 3) for _ in range(n)]
if kind != "loose":
    gain = [due(rng.randint(0, topx))(i) for i in range(n)]
order = perm(n)
rules = []
if kind in ("dag", "loose"):
    while len(rules) < m:
        a, b = sorted(rng.sample(range(n), 2))
        rules.append((order[a], order[b]))
elif kind == "any":
    while len(rules) < m:
        rules.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "shared":
    # small flyovers share costly ones, and pay for them only together
    half = max(1, n * 2 // 3)
    for i in range(half, n):
        gain[i] = max(-top, -km[i] * rng.randint(topx // 2, topx) - rng.randint(0, far))
    for i in range(half):
        gain[i] = max(-top, min(top, -km[i] * rng.randint(0, topx // 2) + rng.randint(0, top // 8 + 1)))
    while len(rules) < m and half < n:
        rules.append((rng.randint(1, half), rng.randint(half + 1, n)))
elif kind == "chain":
    # each one needs the next, and later ones pay off later
    for i in range(n):
        gain[i] = due((i + 1) * topx // (n + 1))(i)
    order = list(range(n, 0, -1)) if m % 2 == 0 else order
    rules = [(order[i], order[i + 1]) for i in range(n - 1)]
elif kind == "layers":
    rows = 5
    wide = max(1, n // rows)
    for i in range(n):
        gain[i] = due(topx * (i // wide) // (rows + 1) + rng.randint(0, topx // (rows + 1)))(i)
    while len(rules) < m and n > wide:
        u = rng.randint(1, n)
        r = (u - 1) // wide
        lo = (r + 1) * wide + 1
        if lo <= n:
            rules.append((u, rng.randint(lo, min(n, lo + wide - 1))))
        elif n <= 2 * wide or r == 0:
            break
elif kind == "loops":
    size = min(3, n)
    for i in range(0, n - size + 1, size):
        for j in range(size):
            rules.append((order[i + j], order[i + (j + 1) % size]))
    while len(rules) < m:
        a, b = sorted(rng.sample(range(n), 2))
        rules.append((order[a], order[b]))
if n < 2:
    rules = []
if q > topx:
    grants = [i % (topx + 1) for i in range(q)]
else:
    grants = [rng.randint(0, topx) for _ in range(q)]
    if q > 1:
        grants[0], grants[1] = topx, 0
rng.shuffle(grants)
print(n, len(rules), q)
print(*gain)
print(*km)
for u, v in rules:
    print(u, v)
print(*grants)
