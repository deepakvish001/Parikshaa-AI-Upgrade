import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = n
hi = 6 if n <= 60 else 10**6
if kind == "zigzag":
    a = [(1 if i % 2 else hi) for i in range(n)]
elif kind == "down":
    a = sorted(arr(n, 1, hi), reverse=True)
elif kind == "flat":
    a = [3] * n
    hi = 4
else:
    a = arr(n, 1, hi)
print(n, q)
print(*a)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    w = rng.randint(1, hi)
    if kind == "edge":
        w = max(1, min(10**6, a[rng.randrange(n)] + rng.randint(0, 1)))
    if n > 100 and kind in ("zigzag", "down", "wide"):
        l, r = rng.randint(1, 20), n - rng.randint(0, 20)
    print(l, r, w)
