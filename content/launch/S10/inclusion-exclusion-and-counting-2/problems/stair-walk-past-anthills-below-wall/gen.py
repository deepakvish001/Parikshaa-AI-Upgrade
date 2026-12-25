import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "square", "diag", "flat", "none", "many", "ends"):
    n = rng.randint(0, 8)
    m = rng.randint(0, n)
    if kind in ("square", "diag"):
        m = n
    if kind == "flat":
        m = rng.randint(0, min(1, n))
    cells = [(x, y) for x in range(n + 1) for y in range(min(x, m) + 1)]
    if kind == "diag":
        cells = [c for c in cells if c[0] - c[1] <= 1]
    inner = [c for c in cells if c not in ((0, 0), (n, m))]
    k = rng.randint(0, min(5, len(inner)))
    if kind == "none":
        k = 0
    if kind == "many":
        k = len(inner) // 2
    hills = rng.sample(inner, k)
    if kind == "ends" and rng.random() < 0.7:
        hills.append(rng.choice([(0, 0), (n, m)]))
        hills = list(set(hills))
        rng.shuffle(hills)
else:
    n = 100000
    k = 1500
    chosen = set()
    if kind == "square":
        m = n
        while len(chosen) < k:
            x = rng.randint(1, n - 1)
            chosen.add((x, rng.randint(max(0, x - 300), x)))
    elif kind == "spread":
        m = 90000
        while len(chosen) < k:
            x = rng.randint(1, n - 1)
            chosen.add((x, rng.randint(0, min(x, m))))
    elif kind == "chain":
        m = n
        for i in range(1, k + 1):
            x = i * 60
            chosen.add((x, x - rng.randint(0, 3)))
    elif kind == "near":
        m = 99999
        while len(chosen) < k:
            x = rng.randint(1, 60)
            chosen.add((x, rng.randint(0, x)))
    else:
        m = 50000
        while len(chosen) < k:
            x = rng.randint(1, n - 1)
            chosen.add((x, rng.randint(0, min(x, m))))
    hills = sorted(chosen)
    rng.shuffle(hills)
print(n, m, len(hills))
for x, y in hills:
    print(x, y)
