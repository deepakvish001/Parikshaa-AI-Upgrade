import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big":
        s = 20000 // t
    else:
        s = rng.randint(2, 8)
    if kind == "exact":
        s = rng.choice([3, 5])
        p = rng.choice([0, 25, 50, 75, 100])
    else:
        p = rng.randint(0, 100)
    hi = {"ties": 3, "big": 100, "mix": 100, "exact": 4}[kind]
    print(s, p)
    print(*[rng.randint(0, hi) for _ in range(s)])
