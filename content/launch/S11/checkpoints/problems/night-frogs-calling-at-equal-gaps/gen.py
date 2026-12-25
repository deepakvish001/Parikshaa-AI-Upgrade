import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "same":
    a = [1] * n
elif kind == "distinct":
    a = perm(n)
elif kind == "beat":
    k = max(1, min(n, rng.randint(2, 4)))
    a = [i % k + 1 for i in range(n)]
elif kind == "broken":
    k = max(1, min(n, rng.randint(2, 4)))
    a = [i % k + 1 for i in range(n)]
    for _ in range(max(1, n // 6)):
        a[rng.randrange(n)] = rng.randint(1, k)
elif kind == "many":
    a = arr(n, 1, max(1, n // 8))
else:
    a = arr(n, 1, min(n, 3))
print(*a)
for _ in range(q):
    if kind in ("same", "beat"):
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(max(l, n - n // 20), n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    print(l, r)
