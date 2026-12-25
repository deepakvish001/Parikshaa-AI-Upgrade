import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big" or kind == "crowd":
        n = 10000 // t
    else:
        n = rng.randint(2, 8)
    step = 3 if kind == "even" else None
    km = [rng.randint(0, 5)]
    for i in range(n - 1):
        km.append(km[-1] + (step or rng.randint(1, 9)))
    on, off, here = [], [], 0
    for i in range(n):
        if kind == "crowd":
            b = rng.randint(1500, 2000)
            g = rng.randint(0, min(5, here))
        else:
            b = rng.randint(0, 2000 if kind == "big" else 9)
            g = rng.randint(0, min(2000, here + b) if kind == "big" else min(9, here))
        here += b - g
        on.append(b)
        off.append(g)
    print(n)
    print(*km)
    print(*on)
    print(*off)
