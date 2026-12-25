import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
if kind == "rand":
    limit = rng.randint(1, 100)
    p = [rng.randint(1, 12) for _ in range(n)]
elif kind == "div":
    limit = rng.choice([12, 24, 30, 60, 120])
    p = [rng.choice([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]) for _ in range(n)]
elif kind == "none":
    limit = rng.randint(1, 5)
    p = [rng.randint(1, 30) for _ in range(n)]
elif kind == "ones":
    limit = 10**15
    p = [1] * n
elif kind == "smooth":
    limit = 10**15
    p = [rng.choice([2**rng.randint(0, 29), 3**rng.randint(0, 18), 5, 7, 6, 1]) for _ in range(n)]
elif kind == "long":
    limit = 720720
    p = [rng.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16]) for _ in range(n)]
elif kind == "over":
    limit = 10**15
    primes = [99991, 100003, 100019, 999999937, 999999929, 1000003, 999983, 31607, 1009]
    p = [rng.choice(primes) for _ in range(n)]
else:
    limit = 10**15
    p = [rng.randint(1, 10**9) for _ in range(n)]
print(n, limit)
print(*p)
