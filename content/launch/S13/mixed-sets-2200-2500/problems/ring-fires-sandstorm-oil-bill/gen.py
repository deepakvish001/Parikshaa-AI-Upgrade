import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
a = arr(n, 1, top)
if kind == "equal":
    a = [top] * n
elif kind == "one":
    a = [1] * n
    a[rng.randrange(n)] = top
elif kind == "two":
    a = [rng.choice([1, top]) for _ in range(n)]
elif kind == "ends":
    a = [1] * n
    a[0] = a[-1] = top
elif kind == "half":
    a = [top if 2 * i < n else 1 for i in range(n)]
elif kind == "sorted":
    a.sort()
elif kind == "opposite":
    a = [1] * n
    a[0] = a[n // 2] = top
print(n)
print(*a)
