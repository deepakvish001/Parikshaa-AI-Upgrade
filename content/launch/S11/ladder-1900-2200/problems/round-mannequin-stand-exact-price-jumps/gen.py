import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
low = 2 * n - 2
high = 2 * (n // 2) * ((n + 1) // 2)
if kind == "low":
    s = low
elif kind == "high":
    s = high
elif kind == "below":
    s = max(1, low - rng.choice([1, 2]))
elif kind == "above":
    s = high + rng.choice([1, 2])
elif kind == "odd":
    s = rng.randint(low, high) | 1
elif kind == "near":
    s = max(low, high - 2 * rng.randint(1, 3))
elif kind == "row":
    s = n * (n - 1) // 2
    s += s % 2
    s = max(low, min(s + 2, high))
elif kind == "edge":
    t = rng.randint(1, max(1, n // 2))
    s = max(low, min(high, 2 * (n - 1 + t * t) + rng.choice([-2, 0, 2])))
else:
    s = 2 * rng.randint(low // 2, high // 2)
print(n, s)
