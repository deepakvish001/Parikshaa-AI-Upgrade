import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "random":
    a = arr(n, 1, 100)
elif kind == "perfect":
    a = [100] * n
elif kind == "bad":
    a = [1] * n
elif kind == "half":
    a = [50] * n
elif kind == "mixed":
    a = [rng.choice([1, 100]) for _ in range(n)]
elif kind == "rise":
    a = sorted(arr(n, 1, 100))
elif kind == "fall":
    a = sorted(arr(n, 1, 100), reverse=True)
elif kind == "one":
    a = [100] * n
    a[rng.randrange(n)] = rng.randint(1, 5)
else:
    a = [rng.choice([50, 51, 97, 3]) for _ in range(n)]
print(n)
print(*a)
