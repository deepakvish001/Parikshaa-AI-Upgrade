import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    R = rng.randint(1, 5)
    pts = [(rng.randint(-8, 8), rng.randint(-6, 6)) for _ in range(n)]
elif kind == "same":
    R = rng.randint(1, 5)
    p = (rng.randint(-5, 5), rng.randint(-R, R))
    pts = [p] * n
elif kind == "far":
    R = rng.randint(1, 4)
    pts = [(rng.randint(-5, 5), rng.choice([-1, 1]) * rng.randint(R + 1, R + 3)) for _ in range(n)]
elif kind == "edge":
    R = 5
    pts = [(rng.randint(-4, 4) * rng.choice([1, 3, 5]), rng.choice([-5, -4, -3, 0, 3, 4, 5])) for _ in range(n)]
elif kind == "near":
    R = 10**7 - rng.randint(0, 1000)
    pts = [(rng.randint(-3, 3) * R + rng.randint(-2, 2), rng.randint(0, 3)) for _ in range(n)]
elif kind == "spread":
    R = rng.randint(1, 10**7)
    pts = [(rng.randint(-10**9, 10**9), rng.randint(-10**7, 10**7)) for _ in range(n)]
elif kind == "dense":
    R = 10**7
    pts = [(rng.randint(-10**6, 10**6), rng.randint(-10**7, 10**7)) for _ in range(n)]
elif kind == "line":
    R = 10**7
    pts = [(10**9 - 20 * 10**6 * i if i < 100 else -10**9 + i, 0) for i in range(n)]
else:
    R = 3000
    pts = [(rng.randint(-20000, 20000), rng.randint(-3000, 3000)) for _ in range(n)]
print(n, R)
for a, b in pts:
    print(a, b)
