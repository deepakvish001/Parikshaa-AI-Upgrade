import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
print(n)
if kind == "ones":
    c = [1] * n
elif kind == "small":
    c = arr(n, 1, 3)
elif kind == "tiny":
    c = arr(n, 1, 2)
elif kind == "equal":
    c = [rng.randint(1, 6)] * n
elif kind == "one_big":
    c = [1] * n
    c[rng.randrange(n)] = 5
elif kind == "max":
    c = [10**9] * n
elif kind == "near_mod":
    c = [rng.choice([999999999, 999999998, 10**9, 10**9 - 3]) for _ in range(n)]
elif kind == "big":
    c = arr(n, 10**8, 10**9)
else:
    c = arr(n, 1, 6)
print(*c)
