import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
low, high = n * (n + 1) // 2, n * n
if kind == "any":
    s = rng.randint(low, high)
elif kind == "near":
    s = rng.choice([low, low + 1, high, high - 1])
elif kind == "out":
    s = rng.choice([max(1, low - 1), high + 1, 1])
elif kind == "tri":
    k = rng.randint(1, n - 1)
    s = low + k * (k + 1) // 2 + rng.choice([0, 1])
elif kind == "high":
    s = high - rng.randint(1, n)
else:
    s = low + rng.randint(n, 3 * n)
print(n, max(1, s))
