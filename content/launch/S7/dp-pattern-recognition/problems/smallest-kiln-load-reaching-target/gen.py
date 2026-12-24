import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, lo, hi, mode = A[1], A[2], A[3], A[4]
weight = arr(n, lo, hi)
w = rng.randint(1, min(10**5, sum(weight) + 2))
if mode == "half":
    w = max(1, min(10**5, sum(weight) // 2))
print(n, w)
print(*weight)
