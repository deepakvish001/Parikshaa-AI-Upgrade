import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    c = [rng.randint(1, 10**9)] * n
elif kind == "two":
    c = [rng.randint(1, 2) for _ in range(n)]
elif kind == "three":
    c = [rng.randint(1, 3) for _ in range(n)]
elif kind == "runs":
    c = []
    x = 0
    while len(c) < n:
        x = (x + rng.randint(1, 2)) % 3
        c += [x + 1] * rng.randint(1, 5)
    c = c[:n]
    k = rng.randrange(n)
    c = c[k:] + c[:k]
elif kind == "wrap":
    # one long stretch of odd length over the join
    left = rng.randint(1, n // 2) | 1
    right = rng.randint(1, max(1, n - left - 1))
    right = right if (left + right) % 2 else right + 1
    mid = [2 + i % 2 for i in range(n - left - right)]
    c = [1] * left + mid + [1] * right
    c = c[:n]
elif kind == "odd_runs":
    c = []
    x = 0
    while len(c) < n:
        x ^= 1
        c += [999999 - x] * rng.choice([3, 5, 7])
    c = c[:n]
elif kind == "one_off":
    c = [7] * n
    c[rng.randrange(n)] = 8
elif kind == "alt":
    c = [1 + i % 2 for i in range(n)]
else:
    c = [rng.randint(1, 10**7) for _ in range(n)]
print(n)
print(*c)
