import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, w, kind = A[1], A[2], A[3], A[4]
if kind == "one":
    c = [1] * (m + 1)
elif kind == "ends":
    # only empty beads and the heaviest beads
    c = [1] + [0] * (m - 1) + [1]
elif kind == "few":
    c = [1] + arr(m, 0, 1)
    c[rng.randrange(m + 1)] += 1
elif kind == "none":
    c = [rng.randint(1, 9 * 10**8)] + [0] * m
elif kind == "top":
    c = arr(m + 1, 9 * 10**8 - 1000, 9 * 10**8)
else:
    c = [rng.randint(1, 9 * 10**8)] + arr(m, 0, 9 * 10**8)
print(n, m, w)
print(*c)
