import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 10)
    t = rng.randint(2, 20)
elif kind == "equal":
    v = rng.randint(1, 6)
    a = [v] * n
    t = 2 * v + rng.randint(-1, 1)
elif kind == "edge":
    a = arr(n, 1, 8)
    t = min(a) + max(a)
elif kind == "none":
    a = arr(n, 10, 30)
    t = rng.randint(1, 19)
elif kind == "all":
    a = arr(n, 1, 10**6)
    t = 4 * 10**9
elif kind == "ones":
    a = [1] * n
    t = 2
elif kind == "huge":
    a = [rng.randint(19 * 10**8, 2 * 10**9) for _ in range(n)]
    t = rng.randint(39 * 10**8, 4 * 10**9)
else:
    a = arr(n, 1, 2 * 10**9)
    t = rng.randint(10**9, 3 * 10**9)
print(n, max(1, t))
print(*a)
