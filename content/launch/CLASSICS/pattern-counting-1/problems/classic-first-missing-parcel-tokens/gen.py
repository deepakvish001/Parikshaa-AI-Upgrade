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
if kind == "mixed":
    a = arr(n, -3, n + 4)
elif kind == "few":
    a = arr(n, 1, 3)
elif kind == "full":
    a = perm(n)
elif kind == "dups":
    half = max(1, n // 2)
    a = [rng.randint(1, half) for _ in range(n)]
elif kind == "above":
    a = [rng.randint(n + 1, n + k) for _ in range(n)]
elif kind == "straddle":
    a = list(range(1, n // 2 + 1))
    a += rng.sample(range(n + 1, n + n + 1), n - len(a))
    rng.shuffle(a)
elif kind == "neg":
    a = arr(n, -10**9, 0)
elif kind == "huge":
    a = arr(n, -10**9, 10**9)
elif kind == "shift":
    a = list(range(2, n + 2))
elif kind == "desc":
    a = list(range(n, 0, -1))
else:
    a = list(range(1, n + 1))
print(n, k)
print(*a)
