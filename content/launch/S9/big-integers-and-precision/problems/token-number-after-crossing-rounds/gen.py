import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, r, kind = A[1], A[2], A[3]
if kind == "small":
    ks = arr(r, 2, 6)
    first = rng.randint(1, n)
elif kind == "two":
    ks = [2] * r
    first = rng.randint(1, n)
elif kind == "three":
    ks = [rng.choice([2, 3]) for _ in range(r)]
    first = n
elif kind == "multiple":
    d = rng.randint(1, 4)
    ks = [d + 1] * r
    first = d * rng.randint(1, max(1, n // d))
elif kind == "huge":
    ks = [rng.randint(10**8, 10**9) for _ in range(r)]
    first = 10**18 - rng.randint(0, 1000)
elif kind == "all2":
    ks = [2] * r
    first = 10**18
elif kind == "max2":
    ks = [2] * r
    first = 1
elif kind == "mix":
    ks = [rng.choice([2, 3, 10**9]) for _ in range(r)]
    first = 10**18
elif kind == "low":
    ks = arr(r, 2, 12)
    first = 10**18 - rng.randint(0, 10**9)
elif kind == "up":
    ks = [2 + i // 3 for i in range(r)]
    first = 10**18
else:
    ks = arr(r, 2, 10**9)
    first = rng.randint(1, 10**18)
print(first, r)
print(*ks)
