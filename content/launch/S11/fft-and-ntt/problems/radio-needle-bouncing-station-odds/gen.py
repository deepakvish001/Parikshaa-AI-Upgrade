import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k_small = A[0] < 100
m, kind = A[1], A[2]
if kind == "two":
    m = 2
t = rng.randint(1, 4) if k_small else 10000
k = rng.randint(0, 6) if k_small else rng.randint(9 * 10**8, 10**9)
s = rng.randint(1, m)
jumps = [rng.randint(1, m - 1) for _ in range(t)]
if kind == "one":
    jumps = [1] * t
elif kind == "full":
    jumps = [m - 1] * t
elif kind == "same":
    jumps = [rng.randint(1, m - 1)] * t
elif kind == "low":
    s = 1
elif kind == "high":
    s = m
elif kind == "still":
    k = 0
elif kind == "allbits":
    k = (1 << 29) - 1
elif kind == "distinct":
    jumps = [1 + i % (m - 1) for i in range(t)]
print(m, s, k, t)
print(*jumps)
