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


n, k, kind = A[1], A[2], A[3]
if kind == "small":
    w = arr(n, 1, 8)
elif kind == "equal":
    w = [rng.randint(1, 10**6)] * n
elif kind == "distinct":
    w = [x * 3 for x in perm(n)]
elif kind == "two":
    w = [rng.choice([1, 10**6]) for _ in range(n)]
elif kind == "cluster":
    w = [rng.randint(1, 20) if rng.random() < 0.6 else rng.randint(999990, 10**6) for _ in range(n)]
elif kind == "high":
    w = arr(n, 999000, 10**6)
else:
    w = arr(n, 1, 10**6)
print(n, k)
print(*w)
