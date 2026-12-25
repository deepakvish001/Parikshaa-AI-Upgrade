import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

low, high, kind = A[1], A[2], A[3]
a = rng.randint(low, high)
b = rng.randint(low, high)
if kind == "same":
    b = a
if kind == "thin":
    b = rng.randint(1, 3)
if kind == "wide":
    a = rng.randint(1, 12)
if kind == "max":
    a = b = high
if kind == "square":
    a = b = rng.choice([x * x for x in range(1, 548) if low <= x * x <= high])
if kind == "under":
    b = rng.choice([x * x for x in range(1, 548) if low <= x * x <= high])
    a = b - 1 if b > 1 else 1
print(a, b)
