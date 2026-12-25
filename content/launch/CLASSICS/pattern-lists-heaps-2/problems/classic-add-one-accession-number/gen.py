import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "nines":
    d = [9] * n
elif kind == "tail":
    k = rng.randint(1, n)
    d = [rng.randint(1, 9)] + [rng.randint(0, 9) for _ in range(n - 1)]
    d[n - k:] = [9] * k
elif kind == "longtail":
    d = [rng.randint(1, 8)] + [9] * (n - 1)
elif kind == "mostly9":
    d = [9 if rng.random() < 0.8 else rng.randint(1, 8) for _ in range(n)]
else:
    d = [rng.randint(1, 9)] + [rng.randint(0, 9) for _ in range(n - 1)]
print(n)
print(*d)
