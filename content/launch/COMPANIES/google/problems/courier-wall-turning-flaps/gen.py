import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

maxr, maxc, maxv, kind = A[1], A[2], A[3], A[4]
r, c = rng.randint(1, maxr), rng.randint(1, maxc)
if kind in ("big", "tall", "wide", "full"):
    r, c = maxr, maxc
if kind == "column":
    c = 1
if kind == "row":
    r = 1
top = [rng.randint(0, maxv) for _ in range(c)]
if kind in ("full", "tall", "wide"):
    top = [maxv - rng.randint(0, 2) for _ in range(c)]
if kind == "one":
    top = [0] * c
    top[rng.randrange(c)] = maxv
if kind == "zero":
    top = [0] * c
letters = "LDR"
if kind == "walls":
    letters = "LR"
def word():
    if kind == "down":
        return "D" * rng.randint(1, 4)
    n = rng.randint(3, 4) if kind in ("full", "long") else rng.randint(1, 4)
    return "".join(rng.choice(letters) for _ in range(n))
print(r, c)
print(*top)
for i in range(r):
    print(*[word() for _ in range(c)])
