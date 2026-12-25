import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
low = n * (n + 1) * (n + 2) // 6
high = n * (n + 1) * (2 * n + 1) // 6
if kind == "random":
    t = rng.randint(low, high)
elif kind == "low":
    t = low + rng.randint(0, min(3, high - low))
elif kind == "high":
    t = high - rng.randint(0, min(3, high - low))
elif kind == "below":
    t = max(1, low - rng.randint(1, 3))
elif kind == "above":
    t = high + rng.randint(1, 3)
elif kind == "switch":
    t = (n - 1) * n * (n + 1) // 6 + n * n + rng.randint(-2, 2)
    t = min(high, max(low, t))
elif kind == "middle":
    t = (low + high) // 2 + rng.randint(-2, 2)
elif kind == "awkward":
    d = rng.choice([2, 3, 5, 6, 10, 11, 14, 19])
    t = max(low, high - d)
print(n, max(1, t))
