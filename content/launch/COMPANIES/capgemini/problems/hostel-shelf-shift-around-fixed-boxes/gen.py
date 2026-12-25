import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "free":
    lock = "." * n
elif kind == "bolted":
    lock = "#" * n
elif kind == "one":
    p = rng.randrange(n)
    lock = "".join("." if i == p else "#" for i in range(n))
elif kind == "dense":
    lock = "".join(rng.choice("....#") for _ in range(n))
elif kind == "ends":
    lock = "".join("#" if i in (0, n - 1) else "." for i in range(n))
else:
    lock = "".join(rng.choice(".#") for _ in range(n))
m = lock.count(".")
if kind in ("huge", "dense"):
    k = rng.randint(10**17, 10**18)
elif kind == "exact" or (kind == "ends" and m > 0):
    k = m * rng.randint(0, 5) + rng.choice([0, 1])
else:
    k = rng.randint(0, 40)
if A[-1] == "big":
    k = rng.randint(10**17, 10**18)
print(n, k)
if n > 1000:
    print(*arr(n, -999999, 999999))
elif kind in ("free", "huge"):
    print(*arr(n, -10**9, 10**9))
else:
    print(*arr(n, -5, 9))
print(lock)
