import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        a = rng.randint(1, 12)
        b = rng.randint(a, 20)
    elif kind == "single":
        a = rng.randint(1, 40)
        b = a
    elif kind == "near":
        a = rng.randint(1, 60)
        b = a + rng.randint(0, 3)
    elif kind == "mid":
        a = rng.randint(1, 300)
        b = rng.randint(a, 300)
    elif kind == "far":
        a = rng.randint(1, 20)
        b = rng.randint(4900, 5000)
    elif kind == "high":
        a = rng.randint(4800, 5000)
        b = rng.randint(a, 5000)
    else:
        a = rng.randint(1, 5000)
        b = rng.randint(a, 5000)
    print(a, b)
