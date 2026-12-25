import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, k, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    a, b = m, k
    if kind == "mix":
        a, b = rng.randint(1, m), rng.randint(1, k)
    elif kind == "scarce":
        a, b = rng.randint(1, 3), rng.randint(5, 8)
    hi = 100 if kind == "full" else 30
    print(a, b)
    print(*[100 if kind == "full" else rng.randint(1, hi) for _ in range(b)])
