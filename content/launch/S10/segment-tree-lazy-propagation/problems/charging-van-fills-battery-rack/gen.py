import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "full", "tiny", "wide"):
    n, q = 50000, 20000
else:
    n, q, V = A[2], A[3], A[4]
cap = arr(n, 1, 10**5) if kind in ("big", "tiny", "wide") else [10**5] * n if kind == "full" else [V] * n if kind == "equal" else arr(n, 1, V)
if kind == "full":
    V = 10**5
print(n, q)
print(*cap)
total = sum(cap)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.randint(1, 2)
    p = l
    if kind == "full":
        if i == 0:
            print(1, 1, 10**10)
            continue
        if i % 100 == 99:
            print(2, n - 2, n)
        else:
            print(1, 1, rng.randint(1, 1000))
        continue
    if kind == "big":
        t = 2 if i % 7 == 6 else 1
        p = rng.randint(1, 3)
        k = 10**10 if i % 7 == 0 else rng.randint(1, 10**5)
        l, r = rng.randint(1, 50), n
    elif kind == "wide":
        k = rng.randint(1, 10**10)
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
    elif kind == "tiny":
        k = rng.randint(1, 3 * 10**5)
        r = min(n, l + rng.randint(0, 3))
    else:
        k = rng.randint(1, max(1, total // rng.choice([1, 2, 4])) + 3)
        if kind == "exact":
            k = sum(cap[p - 1:r])
    if t == 1:
        print(1, p, k)
    else:
        print(2, l, r)
