import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "small":
    k = rng.randint(0, 7)
    x, y = rng.randint(-4, 4), rng.randint(-4, 4)
    pts = [(rng.randint(-4, 4), rng.randint(-4, 4)) for _ in range(n)]
elif mode == "same":
    k = rng.randint(0, 9)
    x, y = 1, -1
    p = (rng.randint(-3, 3), rng.randint(-3, 3))
    pts = [p] * n
elif mode == "big":
    k = rng.randint(10**8, 10**9)
    x, y = rng.randint(-1000, 1000), rng.randint(-1000, 1000)
    pts = [(rng.randint(-1000, 1000), rng.randint(-1000, 1000)) for _ in range(n)]
else:
    k = 10**9 - (mode == "farodd")
    x, y = -1000, 1000
    pts = [(-1000, 1000) if i % 2 == 0 else (1000, -1000) for i in range(n)]
print(n, k, x, y)
for a, b in pts:
    print(a, b)
