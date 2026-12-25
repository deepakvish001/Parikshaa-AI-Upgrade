import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
fake = [[1, 5, 6], [2, 3, 7]]
checks = []
if kind in ("random", "few", "large"):
    top = {"random": 4, "few": 2, "large": 100000}[kind]
    c = arr(n, 1, top)
    for _ in range(q):
        size = rng.randint(1, max(1, n if rng.random() < 0.4 else min(n, 3)))
        checks.append((rng.randint(1, n - size + 1), rng.randint(1, n - size + 1), size))
elif kind == "fake":
    base = rng.choice([0, 100, 50000, 99000])
    x, y = base + rng.randint(1, 900), base + rng.randint(1, 900)
    c = []
    while len(c) + 8 <= n:
        c += [v + base for v in fake[0]] + [x] + [v + base for v in fake[1]] + [y]
    c += [1] * (n - len(c))
    for _ in range(q):
        if n >= 8 and rng.random() < 0.8:
            s = 8 * rng.randrange(n // 8)
            size = rng.choice([4, 4, 3])
            checks.append((s + 1, s + 5, size))
        else:
            checks.append((1, rng.randint(1, n), 1))
else:
    top = 100000
    if kind == "long":
        block = arr(200, 90000, 100000)
    else:
        block = [99999, 100000, 99998]
    c = [block[p % len(block)] for p in range(n)]
    if kind == "long":
        for _ in range(20):
            c[rng.randrange(n)] = rng.randint(1, top)
    for _ in range(q):
        size = rng.randint(n // 2, n - 1)
        checks.append((rng.randint(1, n - size + 1), rng.randint(1, n - size + 1), size))
print(n, len(checks))
print(*c)
for t in checks:
    print(*t)
