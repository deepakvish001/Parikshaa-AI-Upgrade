import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = n
hi = 9 if n <= 60 else 10**6
if kind == "up":
    a = sorted(arr(n, 1, hi))
elif kind == "down":
    a = sorted(arr(n, 1, hi), reverse=True)
elif kind == "flat":
    a = [rng.randint(1, hi)] * n
elif kind == "big":
    a, hi = [10**6] * n, 10**6
else:
    a = arr(n, 1, hi)
print(n, q)
print(*a)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    f = rng.randint(1, hi)
    if kind == "edge":
        f = a[rng.randrange(n)]
    if kind == "big":
        f = 10**6
    if n > 100 and kind in ("up", "down", "big", "wide"):
        l, r = rng.randint(1, 20), n - rng.randint(0, 20)
    if n > 100 and kind == "down":
        f = rng.randint(1, 100)
    print(l, r, f)
