import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "random"
n = A[1]
top = 8 if n <= 40 else 99999999
if kind == "equal":
    a = [rng.randint(1, top)] * n
elif kind == "up":
    a = sorted(rng.randint(1, top) for _ in range(n))
elif kind == "down":
    a = sorted((rng.randint(1, top) for _ in range(n)), reverse=True)
elif kind == "two":
    a = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "valley":
    a = [abs(i - n // 2) + 1 for i in range(n)]
elif kind == "onelow":
    a = [top] * n
    a[n // 2] = 1
elif kind == "max":
    a = [10**9] * n
else:
    a = [rng.randint(1, top) for _ in range(n)]
if kind == "max":
    lo, hi = 1, n
elif kind == "onelow":
    lo, hi = 1, n
elif n <= 40:
    lo = rng.randint(1, n)
    hi = rng.randint(lo, n)
elif kind == "equal":
    lo, hi = n // 4, 3 * n // 4
else:
    lo = rng.randint(1, 50)
    hi = rng.randint(n // 2, n)
print(n, lo, hi)
print(*a)
