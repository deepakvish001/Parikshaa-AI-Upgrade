import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big":
        n, m = rng.choice([(200, 100), (2, 10000), (10000, 2)])
    else:
        n, m = rng.randint(1, 5), rng.randint(1, 6)
    print(n, m)
    hi = {"ties": 2, "big": 300, "mix": 9, "flat": 0}[kind]
    for i in range(n):
        print(*[rng.randint(0, hi) for _ in range(m)])
