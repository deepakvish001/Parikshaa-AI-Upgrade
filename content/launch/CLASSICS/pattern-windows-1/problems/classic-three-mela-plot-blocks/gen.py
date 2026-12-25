import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
top = 10**6
if kind == "random":
    a = [rng.randint(1, 9) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 5)] * n
elif kind == "two":
    a = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "trap":
    a = [rng.randint(1, 2) for _ in range(n)]
    start = rng.randint(1, max(1, n - 2 * k))
    block = [5] * k + [6] * k + [5] * k
    for i, x in enumerate(block):
        if start + i < n:
            a[start + i] = x
elif kind == "up":
    a = sorted(rng.randint(1, 30) for _ in range(n))
elif kind == "down":
    a = sorted((rng.randint(1, 30) for _ in range(n)), reverse=True)
elif kind == "period":
    base = [rng.randint(1, 9) for _ in range(k)]
    a = [base[i % k] for i in range(n)]
elif kind == "large":
    a = [rng.randint(1, top) for _ in range(n)]
elif kind == "max":
    a = [top] * n
elif kind == "nearmax":
    a = [rng.randint(top - 3, top) for _ in range(n)]
elif kind == "lastbest":
    a = [1] * n
    for i in range(n - k, n):
        a[i] = top
    for i in range(k):
        a[i] = top
elif kind == "bigtrap":
    a = [1] * n
    for i, x in enumerate([top - 1] * k + [top] * k + [top - 1] * k):
        a[n // 4 + i] = x
print(n, k)
print(*a)
