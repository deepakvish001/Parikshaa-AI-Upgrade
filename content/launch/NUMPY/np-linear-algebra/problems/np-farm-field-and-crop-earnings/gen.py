import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    f = c = size
    if kind not in ("full", "square"):
        f, c = rng.randint(1, size), rng.randint(1, size)
    elif kind == "square":
        f = c = rng.randint(2, size)
    b_hi, r_hi = (1000, 5000) if kind == "full" else (9, 9)
    print(f, c)
    for _ in range(f):
        print(*arr(c, 0, b_hi))
    for _ in range(f):
        print(*arr(c, 0, r_hi))
