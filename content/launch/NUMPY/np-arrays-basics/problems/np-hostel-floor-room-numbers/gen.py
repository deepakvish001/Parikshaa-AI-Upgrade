import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        a, b, s = rng.randint(1, 20), rng.randint(1, 20), rng.randint(1, 6)
    elif kind == "exact":
        a, s = rng.randint(1, 900000), rng.randint(1, 1000)
        b = a + s * rng.randint(0, 99)
    elif kind == "near":
        a, s = rng.randint(1, 900000), rng.randint(2, 1000)
        b = a + s * rng.randint(1, 98) + rng.choice([-1, 1])
    else:
        a = rng.randint(1, 1000000)
        b = rng.randint(1, 1000000)
        s = max(1, abs(b - a) // rng.randint(50, 99) + 1)
    print(a, b, s)
