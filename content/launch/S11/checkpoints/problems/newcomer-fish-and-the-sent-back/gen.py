import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, g, q, kind = A[1], A[2], A[3], A[4]
full = (1 << k) - 1
top = 10**9 if kind.startswith("big") else 6
if kind == "tight":
    top = 20
c = [rng.randint(0, top) for _ in range(k)]
if kind == "zero":
    c = [rng.choice([0, 0, 3]) for _ in range(k)]
if kind in ("bighuge",):
    c = [10**9] * k
if kind == "bigsmallm":
    c = [rng.randint(0, 10**9) for _ in range(k)]


def some_mask():
    if kind in ("sparse", "bigsparse", "bigsmallm"):
        out = 0
        for _ in range(rng.randint(1, 2)):
            out |= 1 << rng.randrange(k)
        return out
    if kind in ("dense", "bighuge"):
        out = full
        for _ in range(rng.randint(0, 2)):
            out &= ~(1 << rng.randrange(k))
        return out or full
    return rng.randint(1, full)


amounts_top = 10**9 if kind.startswith("big") else (3 if kind == "tight" else 8)
print(k, g, q)
print(*c)
for i in range(g):
    if kind == "bighuge":
        print(some_mask(), 10**9)
    else:
        print(some_mask(), rng.randint(1, amounts_top))
for i in range(q):
    m = some_mask()
    if kind == "bigsmallm":
        m = 1 << rng.randrange(k)
    if kind.startswith("big"):
        t = rng.choice([0, rng.randint(0, 10**9), rng.randint(0, 10**14), 10**14])
    else:
        t = rng.choice([0, 1, rng.randint(0, 20)])
    print(m, t)
