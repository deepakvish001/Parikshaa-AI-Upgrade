import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
def team():
    if kind == "low":
        return rng.randrange(min(n, 2))
    if kind == "high":
        return n - 1 - rng.randrange(min(n, 2))
    return rng.randrange(n)
for _ in range(q):
    k = rng.choice({"wipe": [1, 1, 2, 3, 4, 4], "totals": [1, 1, 3, 3, 3]}.get(kind, [1, 1, 1, 2, 3, 4]))
    a = team()
    b = a if kind == "self" else team()
    if kind in ("low", "high"):
        b = rng.randrange(n)
    if k == 1:
        v = 1000 if kind == "max" else -1000 if kind == "min" else rng.randint(-1000, 1000)
        print(1, a, b, v)
    elif k == 2:
        print(2, b, a)
    else:
        print(k, a)
