import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, mode = A[1], A[2], A[3]
if mode == "small":
    scores = arr(n, 1, 9)
elif mode == "big":
    scores = arr(n, 9 * 10**8, 10**9)
else:
    scores = arr(n, 1, 10**9)
print(n, k)
print(*scores)
