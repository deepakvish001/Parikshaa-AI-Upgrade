import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "zero":
    b = [0] * (n - 1)
elif kind == "tiny":
    b = [rng.randint(0, 1) for _ in range(n - 1)]
elif kind == "big":
    b = [10**4] * (n - 1)
else:
    b = [rng.choice([0, 1, 2, 3, 5]) for _ in range(n - 1)]
print(n, q)
print(*b)
for _ in range(q):
    if kind == "exact" and n > 1:
        i = rng.randint(1, n)
        j = rng.randint(i, n)
        d = max(1, sum(b[i - 1:j - 1]))
    elif kind == "zero" or kind == "tiny":
        i = rng.randint(1, max(1, n // 100))
        d = 10**9 - rng.randint(0, 5)
    elif kind == "big":
        i = rng.randint(1, n)
        d = rng.choice([1, 10**4, 10**4 + 1, 10**9, rng.randint(1, 10**9)])
    else:
        i = rng.randint(1, n)
        d = rng.randint(1, 30 if n < 100 else 10**6)
    print(i, d)
