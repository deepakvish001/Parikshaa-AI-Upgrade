"""Args: seed n k values [mode]
mode: mix (random books from 1 to values, the default), one (only book number values),
      cycle (1..values again and again), twin (two longest stretches of the same length).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, values = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else "mix"
print(n, k)
if mode == "one":
    print(*[values] * n)
elif mode == "cycle":
    print(*[1 + i % values for i in range(n)])
elif mode == "twin":
    # two equally long stretches of different books; the earlier one must be reported
    stretch = list(range(2, values + 2))
    filler = (n - 2 * values) // 3
    log = [1] * filler + stretch + [1] * filler + stretch
    print(*log + [1] * (n - len(log)))
else:
    print(*arr(n, 1, values))
