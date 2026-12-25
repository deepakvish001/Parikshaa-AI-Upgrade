import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "rem":
    k = max(1, min(k, n))
    n = (n // k) * k + rng.randint(0, k - 1)
    n = max(1, min(n, 10**5))
elif kind == "exact":
    k = max(1, min(k, n))
    n = max(k, (n // k) * k)
elif kind == "bigk":
    k = n + rng.randint(1, 5)
    k = min(k, 10**5)
if kind == "same":
    a = [rng.choice([3, 3, 4]) for _ in range(n)]
elif kind == "seq":
    a = list(range(1, n + 1))
else:
    a = [rng.randint(-10**6, 10**6) if n > 50 else rng.randint(-9, 9) for _ in range(n)]
print(n, k)
print(*a)
