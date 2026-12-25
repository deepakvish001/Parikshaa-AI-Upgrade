import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "small":
    a = [rng.randint(0, 4) for _ in range(n)]
elif kind == "weak":
    a = [rng.randint(0, 3 if n <= 50 else 30) for _ in range(n)]
elif kind == "slope":
    a = [min(10**6, max(0, (n - i) // 2 + rng.randint(-3, 3))) for i in range(n)]
elif kind == "late":
    a = [rng.randint(0, n // 3 + 1) for _ in range(n)]
    for i in range(n - max(1, n // 20), n):
        a[i] = 10**6
elif kind == "zero":
    a = [0] * n
    a[rng.randrange(n)] = rng.randint(0, n)
else:
    a = [rng.randint(0, n) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    if kind in ("weak", "late", "slope") and n > 100:
        l = rng.randint(1, n // 10)
        r = rng.randint(n - n // 10, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
