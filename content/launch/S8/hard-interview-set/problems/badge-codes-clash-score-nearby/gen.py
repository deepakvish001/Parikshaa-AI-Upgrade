import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
if mode == "wide":
    top = 131071
    d = rng.randint(1, n)
    k = rng.randint(0, top)
elif mode == "all":
    top = 131071
    d = n
    k = rng.choice([0, 1])
else:
    top = rng.choice([3, 7, 15])
    d = rng.randint(1, n)
    k = rng.randint(0, top)
print(n, d, k)
print(*arr(n, 0, top))
