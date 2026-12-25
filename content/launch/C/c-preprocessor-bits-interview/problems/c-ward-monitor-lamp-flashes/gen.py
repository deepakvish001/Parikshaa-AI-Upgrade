import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
top = 4294967295
print(t)
for _ in range(t):
    w = rng.choice([top, rng.randint(0, top), 1 << rng.randrange(32), 0, 5])
    if kind == "small":
        l = rng.randint(0, 40)
        r = l + rng.randint(0, 40)
    elif kind == "high":
        r = top - rng.choice([0, 0, 1, rng.randint(0, 30)])
        l = r - rng.randint(0, 50)
    elif kind == "power":
        p = 1 << rng.randint(1, 31)
        l = p - rng.randint(1, 2)
        r = min(top, p + rng.randint(0, 30))
    elif kind == "huge":
        l = rng.randint(0, 10)
        r = top - rng.randint(0, 10)
        w = top if rng.random() < 0.7 else rng.randint(0, top)
    else:
        a, b = rng.randint(0, top), rng.randint(0, top)
        l, r = min(a, b), max(a, b)
    print(l, r, w)
