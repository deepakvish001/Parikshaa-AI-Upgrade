import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, kind = A[1], A[2]
M = 998244353
c = {"line": 1, "tall": max(1, r // 50)}.get(kind, r)
if kind == "flat":
    r, c = 1, r
elif A[0] < 100 and kind in ("random", "zerop", "zeroq", "ones"):
    c = rng.randint(1, r)
p, q = rng.randrange(M), rng.randrange(M)
if kind == "zerop":
    p = 0
elif kind == "zeroq":
    q = 0
elif kind == "ones":
    p, q = 1, 1
elif kind == "big":
    p, q = M - 1, M - 2
elif kind == "small":
    p, q = rng.randint(0, 3), rng.randint(0, 3)
top, left = arr(c, 0, M - 1), arr(r, 0, M - 1)
if kind == "big":
    top, left = [M - 1] * c, [M - 1] * r
elif kind == "small":
    top, left = arr(c, 0, 3), arr(r, 0, 3)
elif kind == "onefeed":
    top, left = [1] + [0] * (c - 1), [0] * r
print(r, c, p, q)
print(*top)
print(*left)
