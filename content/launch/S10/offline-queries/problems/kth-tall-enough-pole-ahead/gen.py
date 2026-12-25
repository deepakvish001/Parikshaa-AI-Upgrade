import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = n
hi = 6 if n <= 60 else 10**6
if kind == "same":
    h, hi = [3] * n, 4
elif kind == "up":
    h = sorted(arr(n, 1, hi))
else:
    h = arr(n, 1, hi)
if kind == "short":
    h = [1] * n
    h[-1] = 5
print(n, q)
print(*h)
for _ in range(q):
    s, w, k = rng.randint(1, n), rng.randint(1, hi), rng.randint(1, max(1, n // 2))
    if kind == "edge":
        w, k = h[rng.randrange(n)], rng.randint(1, 3)
    if kind == "short":
        s, w, k = 1, 5, rng.choice([1, 2])
    if kind == "far":
        s, w, k = rng.randint(1, 10), 1, rng.randint(max(1, n - 30), n)
    print(min(s, n), w, min(k, n))
