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


n, q, m, kind = A[1], A[2], A[3], A[4]
print(n, q)
m = min(m, n)
if kind == "once":
    a = perm(n)
elif kind == "pairs":
    a = [i // 2 + 1 for i in range(n)]
    rng.shuffle(a)
elif kind == "blocks":
    a = sorted(arr(n, 1, m))
elif kind == "late":
    a = perm(n)
    for i in range(n - min(n // 2, 3), n):
        a[i] = a[i - n // 2] if n > 1 else 1
elif kind == "cycle":
    a = [i % m + 1 for i in range(n)]
else:
    a = arr(n, 1, m)
print(*a)
have = len({x for x in a if a.count(x) > 1}) if n <= 200 else m
for _ in range(q):
    l = rng.randint(1, n)
    k = rng.randint(1, max(1, min(have, n)))
    if rng.random() < 0.15:
        k = rng.randint(1, n)
    if kind in ("once", "late"):
        l, k = rng.randint(1, min(n, 5)), rng.randint(1, 4)
    elif kind == "pairs" and rng.random() < 0.7:
        l, k = rng.randint(1, min(n, 20)), rng.randint(max(1, n // 2 - 40), n // 2 or 1)
    print(l, min(k, n))
