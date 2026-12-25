import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "diag", "line", "full", "zero", "max", "ends"):
    n, m = rng.randint(0, 6), rng.randint(0, 6)
    if kind == "line":
        m = 0
        n = rng.randint(1, 8)
    cells = [(x, y) for x in range(n + 1) for y in range(m + 1)]
    if kind == "diag":
        cells = [c for c in cells if abs(c[0] - c[1]) <= 1]
    k = rng.randint(0, min(8, len(cells)))
    if kind == "full":
        k = len(cells) if len(cells) <= 16 else 16
    pots = rng.sample(cells, k)
    if kind == "ends":
        pots = list(set(pots) | {(0, 0), (n, m)})
        rng.shuffle(pots)
    k = len(pots)
    t = rng.randint(0, min(k, 4))
    if kind == "zero":
        t = 0
    elif kind == "max":
        t = rng.choice([k, max(k - 1, 0), min(n + m + 1, 300)])
else:
    n = m = 100000
    k = 300
    chosen = set()
    if kind == "chain":
        for i in range(k):
            chosen.add((i * 300, i * 300 + rng.randint(0, 200)))
        t = rng.randint(1, 4)
    elif kind == "spread":
        while len(chosen) < k:
            chosen.add((rng.randint(0, n), rng.randint(0, m)))
        t = rng.randint(1, 3)
    elif kind == "corner":
        while len(chosen) < k:
            chosen.add((rng.randint(0, 25), rng.randint(0, 25)))
        t = rng.randint(3, 8)
    elif kind == "zero":
        for i in range(k):
            chosen.add((i * 300 + rng.randint(0, 200), i * 300))
        t = 0
    else:
        n, m = 100000, 300
        for i in range(k):
            chosen.add((i * 300, i))
        t = rng.randint(100, 200)
    pots = sorted(chosen)
    rng.shuffle(pots)
print(n, m, len(pots), t)
for x, y in pots:
    print(x, y)
