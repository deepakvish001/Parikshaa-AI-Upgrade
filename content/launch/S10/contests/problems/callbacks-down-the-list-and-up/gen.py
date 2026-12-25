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


kind, n = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 5)
elif kind == "wide":
    a = arr(n, 1, 30)
elif kind == "equal":
    a = [rng.randint(1, 8)] * n
elif kind == "two":
    x, y = rng.randint(1, 6), rng.randint(1, 9)
    a = [rng.choice([x, y]) for _ in range(n)]
elif kind == "inc":
    a = sorted(arr(n, 1, 25))
elif kind == "dec":
    a = sorted(arr(n, 1, 25), reverse=True)
elif kind == "gaps":
    a = [rng.choice([2, 4, 6, 7, 9, 13]) for _ in range(n)]
elif kind == "ones":
    a = [1] * n
    for _ in range(max(1, n // 4)):
        a[rng.randrange(n)] = rng.randint(2, 7)
elif kind == "big":
    a = arr(n, 1, 10**9)
elif kind == "max":
    a = [10**9] * n
elif kind == "nearmax":
    a = arr(n, 10**9 - 3, 10**9)
elif kind == "distinct":
    a = perm(n)
elif kind == "evens":
    a = [2 * x for x in perm(n)]
else:
    a = arr(n, 1, 100)
print(n)
print(*a)
