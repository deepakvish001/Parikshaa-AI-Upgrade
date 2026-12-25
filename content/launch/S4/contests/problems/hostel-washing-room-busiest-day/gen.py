import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, d)
elif kind == "small":
    a = arr(n, 1, min(d, 8))
elif kind == "ones":
    a = [1] * n
elif kind == "large":
    a = arr(n, d // 2 + 1, d)
elif kind == "same":
    a = [rng.randint(1, d)] * n
elif kind == "distinct":
    a = list(range(1, min(n, d) + 1))
    a += arr(n - len(a), 1, d)
    rng.shuffle(a)
elif kind == "no_one":
    a = arr(n, min(2, d), min(d, 40))
else:
    base = [v for v in range(2, min(d, 200) + 1) if d // v * v > 0]
    a = [rng.choice(base) for _ in range(n)]
print(n, d)
print(*a)
