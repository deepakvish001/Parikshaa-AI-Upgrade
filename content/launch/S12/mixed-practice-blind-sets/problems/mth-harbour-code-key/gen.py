import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, hi = A[1], A[2], A[3]
km, mm = A[4], A[5]
if kind == "random":
    a = arr(n, 0, hi)
elif kind == "rise":
    a = sorted(arr(n, 0, hi))
elif kind == "fall":
    a = sorted(arr(n, 0, hi), reverse=True)
elif kind == "two":
    a = [rng.choice([0, hi]) for _ in range(n)]
elif kind == "equal":
    a = [hi] * n
elif kind == "zigzag":
    a = [(hi if i % 2 else 0) for i in range(n)]
elif kind == "runs":
    a = [rng.randint(0, hi) for _ in range(max(1, n // 5 + 1))]
    a = [a[i * len(a) // n] for i in range(n)]
else:
    a = [rng.choice([0, 1, 2, 4, 8]) & hi for _ in range(n)]
if km == "zero":
    k = 0
elif km == "all":
    k = n
elif km == "half":
    k = n // 2
else:
    k = rng.randint(0, max(1, n // 2))
if mm == "one":
    m = 1
elif mm == "top":
    m = 2**30
elif mm == "small":
    m = rng.randint(1, 40)
elif mm == "mid":
    m = rng.randint(1, 2**29)
else:
    m = rng.randint(2**27, 2**30)
print(n, k, m)
print(*a)
