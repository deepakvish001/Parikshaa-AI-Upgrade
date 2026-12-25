import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("random", "signs", "onedish", "nomatch", "diagonal"):
    size = A[2]
    r, m, c = rng.randint(1, size), rng.randint(1, size), rng.randint(1, size)
    lo, hi = (1, 1) if kind == "signs" else (1, 9)
    ak = list(range(1, m + 1))
    bk = ak
    if kind == "onedish":
        ak = bk = [rng.randint(1, m)]
    if kind == "nomatch":
        m = max(m, 2)
        ak = list(range(1, m // 2 + 1))
        bk = list(range(m // 2 + 1, m + 1))
    left = [(i, k) for i in range(1, r + 1) for k in ak]
    right = [(k, j) for k in bk for j in range(1, c + 1)]
    if kind == "diagonal":
        left = [(i, i) for i in range(1, min(r, m) + 1)]
    left = rng.sample(left, rng.randint(1, len(left)))
    right = rng.sample(right, rng.randint(1, len(right)))
    def value():
        return rng.randint(lo, hi) * rng.choice((1, -1))
    a = [(x, y, value()) for x, y in left]
    b = [(x, y, value()) for x, y in right]
elif kind in ("overflow", "negative"):
    r, m, c = 1, A[2], 1
    a = [(1, k, 1000) for k in range(1, m + 1)]
    b = [(k, 1, 1000 if kind == "overflow" else -1000) for k in range(1, m + 1)]
elif kind == "cancel":
    r, m, c = 100000, 100000, 100000
    a = [(i, k, 7) for i in rng.sample(range(1, r + 1), 100) for k in (1, 2)]
    cols = rng.sample(range(1, c + 1), 200)
    b = [(k, j, 9 if k == 1 else -9) for k in (1, 2) for j in cols]
    b[0] = (b[0][0], b[0][1], 8)
elif kind == "dense":
    r, m, c = 100000, 100000, 100000
    rows = rng.sample(range(1, r + 1), 40)
    cols = rng.sample(range(1, c + 1), 40)
    mids = rng.sample(range(1, m + 1), 500)
    a = [(i, k, rng.choice((-1000, 1000, 999))) for i in rows for k in mids]
    b = [(k, j, rng.choice((-1000, 1000, 999))) for k in mids for j in cols]
else:
    r, m, c = 100000, (100000 if kind == "apart" else 2000), 100000
    rows = rng.sample(range(1, r + 1), 200)
    cols = rng.sample(range(1, c + 1), 200)
    left = set()
    while len(left) < 20000:
        left.add((rng.choice(rows), rng.randint(1, m // 2 if kind == "apart" else m)))
    right = set()
    while len(right) < 20000:
        right.add((rng.randint(m // 2 + 1 if kind == "apart" else 1, m), rng.choice(cols)))
    def value():
        return rng.randint(1, 1000) * rng.choice((1, -1))
    a = [(x, y, value()) for x, y in sorted(left)]
    b = [(x, y, value()) for x, y in sorted(right)]
rng.shuffle(a)
rng.shuffle(b)
print(r, m, c, len(a), len(b))
for x, y, v in a + b:
    print(x, y, v)
