import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "equal":
    v = rng.randint(1, 10**6 if n > 20 else 5)
    t = [v] * n
elif kind == "two":
    t = [rng.choice((1, 10**6)) for _ in range(n)]
elif kind == "sorted":
    t = sorted(arr(n, 1, 10**6 if n > 20 else 30))
elif kind == "desc":
    t = sorted(arr(n, 1, 10**6 if n > 20 else 30), reverse=True)
elif kind == "skew":
    t = [rng.randint(1, 3) if rng.random() < 0.8 else rng.randint(500000, 10**6) for _ in range(n)]
elif kind == "powers":
    t = [2 ** rng.randint(0, 19) for _ in range(n)]
elif kind == "big":
    t = arr(n, 999000, 10**6)
elif kind == "small":
    t = arr(n, 1, 6)
else:
    t = arr(n, 1, 10**6 if n > 20 else 40)
print(n, k)
print(*t)
