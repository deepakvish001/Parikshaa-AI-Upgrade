import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
hi = 9 if n * m <= 100 else 10**9
g = [arr(m, 0, hi) for _ in range(n)]
if kind == "same":
    g = [[5] * m for _ in range(n)]
elif kind == "empty":
    g = [[0] * m for _ in range(n)]
elif kind == "sparse":
    g = [[rng.choice([0, 0, 0, rng.randint(1, hi)]) for _ in range(m)] for _ in range(n)]
elif kind == "rising":  # every person sees: kills same-row updates
    g = [[r * m + c + 1 for c in range(m)] for r in range(n)]
elif kind == "diag":  # kills own column only
    g = [[(n - r) * 2 + (c % 2) * 100 for c in range(m)] for r in range(n)]
elif kind == "tallfront":  # kills looking only one row ahead
    g = [[(1000 if r == 0 else (r % 5) + 1) for c in range(m)] for r in range(n)]
elif kind == "max":
    g = [[10**9] * m for _ in range(n)]
print(n, m)
for row in g:
    print(*row)
