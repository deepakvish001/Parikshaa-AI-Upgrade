import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "big":
    k, w = 1, 10**9
    days = [rng.randint(1, 10**9) for _ in range(n)]
    days[0] = 10**9
elif kind == "bigk":
    k, w = n // 2, 10**9
    days = [rng.randint(5 * 10**8, 10**9) for _ in range(n)]
elif kind == "dense":
    k, w = rng.randint(1, 50), rng.randint(1000, 10**6)
    days = [rng.randint(1, 10**6) for _ in range(n)]
elif kind == "far":
    k, w = 3, 5 * 10**8
    days = [rng.choice([1, 2, 3, 10**9 - 2, 10**9 - 1, 10**9]) for _ in range(n)]
elif kind == "step":
    w = 1000
    k = 2
    days = [1 + 999 * i + rng.randint(0, 2) for i in range(n)]
    rng.shuffle(days)
elif kind == "same":
    k, w = rng.randint(1, n), rng.randint(1, 8)
    days = [rng.randint(1, 9)] * n
elif kind == "two":
    k, w = rng.randint(1, max(1, n // 2)), rng.randint(1, 10)
    a = rng.randint(1, 10)
    days = [rng.choice([a, a + w - 1, a + w]) for _ in range(n)]
else:
    k, w = rng.randint(1, min(n, 4)), rng.randint(1, 12)
    days = [rng.randint(1, 30) for _ in range(n)]
print(n, k, w)
print(*days)
