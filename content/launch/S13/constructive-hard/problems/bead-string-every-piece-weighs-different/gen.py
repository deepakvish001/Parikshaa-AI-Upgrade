import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
low = 2 * n + 2
b = low
if kind == "near":
    b = low + rng.randint(0, 2 * n)
elif kind == "square":
    b = rng.randint(max(low, n * n // 8), max(low, n * n))
elif kind == "high":
    b = 10**9 - rng.randint(0, 5)
elif kind == "any":
    b = rng.randint(low, 10**9)
print(n, b)
