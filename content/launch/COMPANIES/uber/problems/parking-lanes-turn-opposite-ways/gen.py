import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, kind = A[1], A[2], A[3]
if kind == "huge":
    k = 10**9 - rng.randint(0, 5)
elif kind == "zero":
    k = 0
elif kind == "small":
    k = rng.randint(1, 6)
else:
    k = rng.randint(0, 100)
top = 3 if kind == "small" else 10**6
print(r, c, k)
for _ in range(r):
    print(*arr(c, 0, top))
