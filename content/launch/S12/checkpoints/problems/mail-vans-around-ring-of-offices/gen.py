import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6
if kind in ("small", "tight", "novan", "allvan", "starve", "zero", "two"):
    lim = 6
else:
    lim = top


def one(k):
    x, y, z = rng.randint(0, lim), rng.randint(0, lim), rng.randint(0, lim)
    if kind == "tight":
        z = rng.randint(0, 2)
    elif kind == "novan":
        z = 0 if rng.random() < 0.5 else z
    elif kind == "allvan":
        z = lim
    elif kind == "starve":
        if k % 2:
            x, y = rng.randint(3, lim), 0
        else:
            x = rng.randint(0, 1)
        z = rng.randint(1, lim)
    elif kind == "zero":
        y = 0 if rng.random() < 0.7 else y
    elif kind == "two":
        x, y, z = rng.choice((0, 5)), rng.choice((0, 5)), rng.choice((0, 3))
    elif kind == "huge":
        x, y, z = rng.randint(900000, top), rng.randint(900000, top), rng.randint(900000, top)
    elif kind == "wave":
        if k % 2:
            x, y = rng.randint(500000, top), rng.randint(0, 100)
        else:
            x, y = rng.randint(0, 100), rng.randint(500000, top)
    elif kind == "chain":
        x, y, z = top, top, rng.randint(1, top)
        if k == 0:
            x = 0
        if k == n - 1:
            y = 0
    return x, y, z


first = [one(k) for k in range(n)]
print(n, q)
for j in range(3):
    print(*[t[j] for t in first])
for _ in range(q):
    k = rng.randrange(n)
    print(k + 1, *one(k))
