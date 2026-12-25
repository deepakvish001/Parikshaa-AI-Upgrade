import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import itertools
kind, n, m = A[1], A[2], A[3]
if kind == "rand":
    k = rng.randint(1, 3)
    s = [(rng.randrange(m), rng.randrange(m)) for _ in range(n)]
elif kind == "full":
    k = rng.randint(1, 3)
    s = []
    for _ in range(n):
        a = rng.randrange(m)
        s.append((a, a) if rng.random() < 0.3 else (a, rng.randrange(m)))
elif kind == "short":
    k = rng.randint(1, 2)
    s = []
    for _ in range(n):
        a = rng.randrange(m)
        s.append((a, (a + rng.randint(1, max(1, m // max(2, n // 2)))) % m))
elif kind == "midnight":
    k = 1
    lo, hi = m // 4, max(m // 4 + 1, 3 * m // 4)
    s = []
    for _ in range(n):
        a = rng.randrange(lo, hi)
        s.append((a, min(hi, a + rng.randint(1, max(1, (hi - lo) // 2)))))
elif kind == "ties":
    k = 1
    step = max(2, m // max(1, n))
    s = [(i * step, i * step + step // 2) for i in range(min(n, m // step))]
    rng.shuffle(s)
elif kind == "allweak":
    k = n + 1
    s = [(rng.randrange(m), rng.randrange(m)) for _ in range(n)]
elif kind == "covered":
    k = max(1, n - 1)
    s = [(a, a) for a in [rng.randrange(m) for _ in range(n)]]
elif kind == "layers":
    k = 2
    half = n // 2
    step = max(1, m // max(1, half))
    s = [((i * step) % m, ((i + 1) * step + step // 2) % m) for i in range(n)]
n = len(s)
print(m, k, n)
for a, b in s:
    print(a, b)
