import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
M = 10**6
if kind == "tiny":
    M = 4
if kind == "small":
    M = 10
print(n, k)
def side(i):
    if kind in ("big", "huge"):
        lo = rng.randint(0, 1000)
        hi = M - rng.randint(0, 1000)
    elif kind == "nested":
        lo, hi = i * 997 + 1, M - i * 991 - 2
    elif kind == "stripes":
        lo = i * 9000 + rng.randint(0, 500)
        hi = lo + rng.randint(1000, 8000)
    else:
        lo, hi = sorted(rng.sample(range(M + 1), 2))
    return lo, hi
for i in range(n):
    if kind == "stripes":
        x, z = (0, M - 1), (1, M)
        y = side(i)
    else:
        x, y, z = side(i), side(i), side(i)
    print(x[0], y[0], z[0], x[1], y[1], z[1])
