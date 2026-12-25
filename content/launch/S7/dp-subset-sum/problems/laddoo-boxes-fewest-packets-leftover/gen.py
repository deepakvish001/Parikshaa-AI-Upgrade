# Args: seed n m lo hi kind. Kinds: miss (no group works), any; need (many equal remainders, many packets needed), single (only the last packet leaves r), zero (r = 0), huge (packets near hi, the sum overflows 32 bits).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if A[5] in ("need", "single", "zero", "huge"):
    n, m, lo, hi = A[1], A[2], A[3], A[4]
    if A[5] == "need":
        a = [m * rng.randint(1, hi // m - 1) + 1 for _ in range(n)]
        r = n % m if n < m else m - 1
    elif A[5] == "single":
        a = [m * rng.randint(1, hi // m - 1) for _ in range(n - 1)]
        r = rng.randint(1, m - 1)
        a.append(m * rng.randint(1, hi // m - 1) + r)
    elif A[5] == "zero":
        a = arr(n, lo, hi)
        r = 0
    else:
        a = arr(n, hi - 1000, hi)
        r = sum(a[: n // 2]) % m
    print(n, m, r)
    print(*a)
else:
    n, m, lo, hi = A[1], A[2], A[3], A[4]
    a = arr(n, lo, hi)
    if A[5] == "miss" and m > 1:
        a = [m * rng.randint(1, 1000) for _ in range(n)]
        r = rng.randint(1, m - 1)
    else:
        r = rng.randint(0, m - 1)
    print(n, m, r)
    print(*a)
