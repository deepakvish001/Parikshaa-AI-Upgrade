import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("path", "heavy"):
    p = list(range(1, n))
elif kind == "star":
    p = [1] * (n - 1)
elif kind == "comb":
    p = [max(1, i - 1) if i % 2 == 0 else max(1, i - 2) for i in range(2, n + 1)]
elif kind == "deep":
    p = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    p = [rng.randint(1, i - 1) for i in range(2, n + 1)]
if kind == "equal":
    w = [7] * n
elif kind == "two":
    w = [rng.choice([1, 10**9]) for _ in range(n)]
elif kind == "heavy":
    w = [10**9 if i % 2 else 10**9 - 1 for i in range(n)]
    w[0] = 1
elif kind == "small" or n <= 12:
    w = [rng.randint(1, 6) for _ in range(n)]
else:
    w = [rng.randint(1, 10**9) for _ in range(n)]
print(n, q)
print(*w)
if n > 1:
    print(*p)
for i in range(q):
    if kind in ("path", "heavy"):
        u, v = rng.randint(1, max(1, n // 50)), n - rng.randint(0, n // 50)
        v = max(1, v)
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    top = 10**4 if rng.random() < 0.5 else 5
    a, b = rng.randint(1, top), rng.randint(1, top)
    if i % 7 == 3:
        a, b = 1, 10**4
    if i % 7 == 5:
        a, b = 10**4, 1
    print(u, v, a, b)
