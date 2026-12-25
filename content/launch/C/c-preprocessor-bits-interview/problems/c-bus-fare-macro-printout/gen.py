import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
hi = 12 if kind in ("small", "near", "same", "neg") else 1000
a, b, c = [rng.randint(-hi, hi) for _ in range(3)]
if kind == "neg":
    a, b = -abs(a), -abs(b) * 2 - 1
if kind == "near":
    b = a + rng.randint(8, 12)
if kind == "same":
    b = a
if kind == "max":
    a, b, c = [rng.choice([-1000, 1000]) for _ in range(3)]
if kind == "odd":
    b = 2 * rng.randint(-400, 400) + 1
print(a, b, c)
