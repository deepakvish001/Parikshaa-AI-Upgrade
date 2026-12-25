import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, s, e, kind = A[1], A[2], A[3], A[4], A[5]
if s == 0:
    s = rng.randint(1, m)
if e == 0:
    e = rng.randint(1, m)
if kind == "nostay":
    # the parity of n decides whether anything is possible
    a, u, d = [0] * m, arr(m - 1, 1, 3), arr(m - 1, 1, 3)
elif kind == "ones":
    a, u, d = [1] * m, [1] * (m - 1), [1] * (m - 1)
elif kind == "holes":
    a, u, d = arr(m, 0, 2), arr(m - 1, 0, 2), arr(m - 1, 0, 2)
elif kind == "oneway":
    a, u, d = arr(m, 0, 5), arr(m - 1, 1, 5), [0] * (m - 1)
elif kind == "top":
    a, u, d = arr(m, 10**9 - 9, 10**9), arr(m - 1, 10**9 - 9, 10**9), arr(m - 1, 10**9 - 9, 10**9)
else:
    a, u, d = arr(m, 0, 10**9), arr(m - 1, 0, 10**9), arr(m - 1, 0, 10**9)
print(m, n, s, e)
print(*a)
print(*u)
print(*d)
