import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        l = rng.randint(1, 30)
        r = rng.randint(l, 40)
        d = rng.randint(1, 8)
    elif kind == "short":
        d = rng.randint(2, 30)
        l = rng.randint(1, 100)
        r = l + rng.randint(0, d - 1)
    elif kind == "multiple":
        d = rng.randint(1, 10)
        l = d * rng.randint(1, 8)
        r = l + rng.randint(0, 20)
    elif kind == "bigd":
        d = rng.randint(1291, 5000)
        l = rng.randint(1, 10**4 - 1)
        r = rng.randint(max(l, d), 10**4)
    elif kind == "max":
        l = rng.randint(1, 3)
        r = 10**4 - rng.randint(0, 2)
        d = rng.choice([1, 2, 1291, 5000, 9999, 10**4, rng.randint(1, 10**4)])
    else:
        l = rng.randint(1, 10**4)
        r = rng.randint(l, 10**4)
        d = rng.randint(1, 10**4 if rng.random() < 0.5 else 20)
    print(l, r, d)
