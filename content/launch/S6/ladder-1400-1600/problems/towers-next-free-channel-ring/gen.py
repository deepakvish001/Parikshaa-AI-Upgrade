import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
print(n, q)
if kind == "random":
    print(*arr(q, 1, n))
elif kind == "few":
    hot = arr(3, 1, n)
    print(*[rng.choice(hot) for _ in range(q)])
elif kind == "one":
    print(*[1] * q)
else:
    print(*[n] * q)
