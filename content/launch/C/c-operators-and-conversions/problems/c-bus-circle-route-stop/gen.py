import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
print(k, q)
for _ in range(q):
    if kind == "back":
        s = -rng.randint(0, 3 * k)
    elif kind == "exact":
        s = k * rng.randint(-4, 4)
    elif kind == "huge":
        s = rng.choice([-1, 1]) * rng.randint(1999000000, 2000000000)
    else:
        s = rng.randint(-3 * k, 3 * k)
    print(max(-2000000000, min(2000000000, s)))
