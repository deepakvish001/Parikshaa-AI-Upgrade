import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
big = n > 1000
top = 10000 if big else 9
if mode == "tiny":
    k = 1
elif mode == "wide":
    k = max(1, n - 2)
else:
    k = rng.randint(1, max(1, min(n, 6)))
if mode == "neg":
    p = arr(n, -top, -1)
else:
    p = arr(n, -top, top)
print(n, k)
print(*p)
