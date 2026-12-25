import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "three":
    pool = [1, 2, 3]
elif kind == "four":
    pool = [5, 6, 7, 8]
elif kind == "distinct":
    pool = None
elif kind == "big":
    pool = [10**9, 10**9 - 1, 999999937, 1, 2]
else:
    pool = [rng.randint(1, 10**9) for _ in range(6)]
def pick(i):
    if pool is None:
        return rng.randint(1, 10**9)
    if kind == "thirds":
        return pool[i % 3]
    if kind == "heavy":
        roll = rng.random()
        if roll < 0.36:
            return pool[0]
        if roll < 0.72:
            return pool[1]
        return rng.randint(1, 10**9)
    if kind == "blocks":
        return pool[(i * 7 // max(n, 1)) % 6]
    if kind == "one":
        return pool[0] if rng.random() < 0.34 else rng.randint(1, 10**9)
    return rng.choice(pool)
c = [pick(i) for i in range(n)]
print(n, q)
print(*c)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        i = rng.randint(1, n)
        print(1, i, pick(rng.randrange(n)))
        continue
    if kind in ("thirds", "heavy", "blocks", "one", "big") and n > 100 and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n if rng.random() < 0.6 else min(n, l + 8))
    print(2, l, r)
