import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    k = rng.randint(1, 60)
    p = [(rng.randint(1, 6), rng.randint(1, 4), rng.randint(0, 7)) for _ in range(n)]
elif kind == "same":
    k = rng.randint(1, 60)
    one = (rng.randint(1, 4), rng.randint(1, 3), rng.randint(0, 5))
    p = [one] * n
elif kind == "norest":
    k = rng.randint(1, 60)
    p = [(rng.randint(1, 4), rng.randint(1, 3), 0) for _ in range(n)]
elif kind == "longrest":
    k = rng.randint(1, 60)
    p = [(rng.randint(1, 3), 1, rng.randint(10, 20)) for _ in range(n)]
elif kind == "big":
    k = 10**9 - rng.randint(0, 1000)
    p = [(rng.randint(1, 10**6), rng.randint(1, 10**6), rng.randint(0, 10**6)) for _ in range(n)]
elif kind == "slow":
    k = 10**9
    p = [(10**6 - rng.randint(0, 3), rng.randint(1, 3), 10**6) for _ in range(n)]
elif kind == "ties":
    k = 10**9 - rng.randint(0, 10**5)
    p = [(2, 3, 5)] * n
elif kind == "fast":
    k = rng.randint(1, 1000)
    p = [(1, 10**6, 0)] * (n - 1) + [(10**6, 1, 10**6)]
    k = 10**9
else:
    k = 10**9
    p = [(1, rng.randint(1, 5), rng.randint(0, 3)) for _ in range(n)]
print(n, k)
for row in p:
    print(*row)
