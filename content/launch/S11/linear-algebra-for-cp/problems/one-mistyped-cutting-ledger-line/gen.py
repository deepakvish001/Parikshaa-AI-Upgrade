import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, p, kind = A[1], A[2], A[3], A[4]
x = arr(n, 0, p - 1)


def total(row):
    return sum(a * b for a, b in zip(row, x)) % p


rows = [arr(n, 0, p - 1) for _ in range(m)]
if kind in ("sparse", "one-sparse"):
    rows = [[rng.randrange(1, p) if rng.random() < 0.25 else 0 for _ in range(n)] for _ in range(m)]
elif kind in ("low", "one-low", "two-low"):
    base = [arr(n, 0, p - 1) for _ in range(max(1, min(m, n) // 2))]
    rows = []
    for _ in range(m):
        cs = arr(len(base), 0, p - 1)
        rows.append([sum(c * b[j] for c, b in zip(cs, base)) % p for j in range(n)])
elif kind == "dup" or kind == "one-dup":
    base = [arr(n, 0, p - 1) for _ in range(max(1, m // 3))]
    rows = [list(rng.choice(base)) for _ in range(m)]
elif kind in ("empty-rows",):
    for i in range(m):
        if rng.random() < 0.5:
            rows[i] = [0] * n
full = [r + [total(r)] for r in rows]


def spoil(i):
    full[i][n] = (full[i][n] + rng.randrange(1, p)) % p


if kind.startswith("one") or kind == "empty-rows":
    spoil(rng.randrange(m))
elif kind.startswith("two"):
    for i in rng.sample(range(m), min(2, m)):
        spoil(i)
elif kind == "three":
    for i in rng.sample(range(m), min(3, m)):
        spoil(i)
elif kind == "last":
    spoil(m - 1)
elif kind == "noise":
    full = [arr(n, 0, p - 1) + [rng.randrange(p)] for _ in range(m)]
print(m, n, p)
for r in full:
    print(*r)
