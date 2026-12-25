import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, cap = A[1], A[2], A[3]
a = [rng.randint(1, cap) for _ in range(n)]
if kind == "equal":
    a = [rng.randint(1, cap)] * n
elif kind == "two":
    x, y = rng.randint(1, cap), rng.randint(1, cap)
    a = [rng.choice((x, y)) for _ in range(n)]
elif kind == "one":
    a = [rng.randint(1, 2) for _ in range(n)]
    a[rng.randrange(n)] = cap
elif kind == "high":
    a = [rng.randint(max(1, cap - 3), cap) for _ in range(n)]
elif kind == "huge":
    a = [rng.randint(cap // 2, cap) for _ in range(n)]
top = min(sum(a), 10**9)
if kind in ("all", "huge", "biggest"):
    k = top
elif kind == "first":
    k = 1
elif kind == "nearly":
    k = max(1, top - rng.randint(1, 5))
else:
    k = rng.randint(1, top)
if kind == "biggest":
    a = [cap] * n
    k = min(n * cap, 10**9)
print(n, k)
print(*a)
