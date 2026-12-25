import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = n
top = 6 if n <= 60 else 10**6
if kind == "line":
    houses = [(x, x) for x in arr(n, 0, top)]
elif kind == "same":
    houses = [(top // 2, top // 2)] * n
else:
    houses = [(rng.randint(0, top), rng.randint(0, top)) for _ in range(n)]
print(n, q)
for x, y in houses:
    print(x, y)
for _ in range(q):
    X, Y, d = rng.randint(0, top), rng.randint(0, top), rng.randint(0, top)
    if kind in ("edge", "same"):
        x, y = houses[rng.randrange(n)]
        d = abs(x - X) + abs(y - Y) - rng.randint(0, 1)
        d = max(0, d)
    if kind == "zero":
        X, Y = houses[rng.randrange(n)]
        d = 0
    if kind == "wide":
        d = rng.randint(top, 2 * top)
    print(X, Y, d)
