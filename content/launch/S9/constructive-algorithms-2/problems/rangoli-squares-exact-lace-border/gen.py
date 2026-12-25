import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
low = 2
while (low // 2) * (low - low // 2) < k:
    low += 1
low *= 2
high = 2 * k + 2
if kind == "min":
    p = low
elif kind == "under":
    p = low - 2
elif kind == "max":
    p = high
elif kind == "over":
    p = high + 2
elif kind == "odd":
    p = rng.randrange(low + 1, high + 1, 2)
elif kind == "inside":
    p = rng.randrange(low, high + 1, 2)
elif kind == "nearmin":
    p = min(high, low + 2 * rng.randint(1, 4))
elif kind == "nearmax":
    p = max(low, high - 2 * rng.randint(1, 4))
else:
    p = rng.randint(1, high + 3)
print(k, max(1, p))
