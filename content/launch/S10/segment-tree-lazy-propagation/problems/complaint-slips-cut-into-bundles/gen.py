import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    meter = [rng.randint(1, min(n, 3)) for _ in range(n)]
    limit = rng.randint(1, n)
    fee = rng.randint(0, 3)
elif kind == "normal":
    meter = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
    limit = rng.randint(1, n)
    fee = rng.randint(0, 5)
elif kind == "few":
    meter = [rng.randint(1, min(n, 30)) for _ in range(n)]
    limit = n
    fee = rng.randint(0, 3)
elif kind == "distinct":
    meter = list(range(1, n + 1))
    rng.shuffle(meter)
    limit = n
    fee = 0
elif kind == "costly":
    meter = [rng.randint(1, n) for _ in range(n)]
    limit = rng.randint(1, max(1, n // 100))
    fee = 10**6
elif kind == "same":
    meter = [n] * n
    limit = n
    fee = rng.randint(0, 1)
else:
    meter = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
    limit = n
    fee = rng.randint(0, 2)
print(n, limit, fee)
print(*meter)
