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
if kind == "few":
    a = arr(n, 1, 3)
elif kind == "some":
    a = arr(n, 1, max(2, n // 3))
elif kind == "one":
    a = [rng.randint(1, 35000)] * n
elif kind == "distinct":
    a = perm(n)
elif kind == "twice":
    h = perm(n // 2)
    a = (h + h + [35000])[:n]
elif kind == "mirror":
    h = perm(n // 2)
    a = (h + h[::-1] + [35000])[:n]
elif kind == "bursts":
    a = []
    while len(a) < n:
        a += [rng.randint(1, max(2, n // 5))] * rng.randint(1, 4)
    a = a[:n]
elif kind == "two":
    a = [rng.choice([1, 35000]) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    mode = rng.randrange(6)
    if kind in ("twice", "mirror") and mode < 4:
        l = rng.randint(max(1, n // 2 - n // 8), n // 2 + 1)
        r = min(n, l + rng.randint(0, max(0, n // 20)))
    elif mode == 0:
        l = r = rng.randint(1, n)
    elif mode == 1:
        l = rng.randint(1, min(3, n))
        r = rng.randint(l, n)
    elif mode == 2:
        r = rng.randint(max(1, n - 2), n)
        l = rng.randint(1, r)
    elif mode == 3:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 2))
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
