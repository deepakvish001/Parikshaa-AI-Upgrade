# Args: seed, n, lightest, heaviest, mode (any, half; anti: parity, nearall, exactall, short, lightest)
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
if mode == "parity":
    weight = [x - x % 2 for x in weight]
    w = sum(weight) // 2 | 1
elif mode == "nearall":
    w = sum(weight) - rng.randint(1, lo - 1)
elif mode == "exactall":
    w = sum(weight)
elif mode == "short":
    w = sum(weight) + 1
elif mode == "lightest":
    w = 1
print(n, w)
print(*weight)
