import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    k = rng.randint(0, n)
    u = [rng.randint(1, 9) for _ in range(n)]
elif kind == "ties":
    k = rng.randint(0, n)
    u = [rng.randint(1, 2) for _ in range(n)]
elif kind == "tight":
    k = rng.randint(1, 2)
    u = [rng.randint(1, 20) for _ in range(n)]
elif kind == "rising":
    k = rng.randint(1, max(1, n // 2))
    u = sorted(rng.randint(1, 10**9) for _ in range(n))
elif kind == "any":
    k = rng.randint(0, n)
    u = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "zero":
    k = 0
    u = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "free":
    k = n
    u = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "slow":
    k = n
    u = list(range(10**9 - n, 10**9))
elif kind == "half":
    k = n // 2
    u = list(range(1, n + 1))
else:
    k = 1
    u = [rng.randint(1, 100) for _ in range(n)]
print(n, k)
print(*u)
