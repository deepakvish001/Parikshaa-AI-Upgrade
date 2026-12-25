import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    a = arr(n, 1, 4)
elif kind == "small":
    a = arr(n, 1, 30)
elif kind == "equal":
    a = [rng.randint(1, 8)] * n
elif kind == "up":
    a = sorted(arr(n, 1, 12))
elif kind == "two":
    v = rng.randint(2, 9)
    a = [rng.choice((v, v - 1)) for _ in range(n)]
elif kind == "huge":
    a = arr(n, top - 3, top)
elif kind == "same":
    a = [top] * n
elif kind == "one":
    a = arr(n, 1, 5)
    a[rng.randrange(n)] = top
else:
    a = arr(n, 1, top)
s = sum(a)
if kind in ("huge", "same"):
    k = s - rng.randint(0, 2 * n)
elif A[3] == 1:
    k = s
elif A[3] == 2:
    k = 1
else:
    k = rng.randint(1, s)
print(n, max(1, k))
print(*a)
