import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, k, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
senior = [rng.randint(0, 1) for _ in range(n)]
free = arr(n, 0, full)
if kind == "full":
    free = [full] * n
elif kind == "dense":
    free = [full ^ (1 << rng.randrange(m)) if rng.random() < 0.7 else full for _ in range(n)]
elif kind == "same":
    free = [rng.randint(0, full)] * n
elif kind == "juniors":
    senior = [0] * n
elif kind == "seniors":
    senior = [1] * n
elif kind == "one":
    senior = [0] * n
    senior[rng.randrange(n)] = 1
elif kind == "empty":
    free = [0] * n
print(m, n, k)
print(*free)
print(*senior)
