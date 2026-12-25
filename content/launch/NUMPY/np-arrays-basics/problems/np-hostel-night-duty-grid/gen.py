import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        s, n, k = rng.randint(1, 4), rng.randint(1, 4), rng.randint(-3, 3)
    elif kind == "wide":
        s = rng.randint(1, 5)
        n = rng.randint(8, 12)
        k = rng.randint(0, n - 1)
    elif kind == "tall":
        n = rng.randint(1, 5)
        s = rng.randint(8, 12)
        k = -rng.randint(0, s - 1)
    else:
        s, n, k = rng.randint(8, 12), rng.randint(8, 12), rng.randint(-15, 15)
    print(s, n, k)
