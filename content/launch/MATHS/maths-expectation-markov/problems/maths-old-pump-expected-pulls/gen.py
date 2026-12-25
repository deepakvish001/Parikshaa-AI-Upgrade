import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "zero":
    a = [0] * (n - 1) + [rng.randint(1, 100)]
elif kind == "sure":
    a = [rng.randint(0, 100) for _ in range(n)]
    a[rng.randrange(n)] = 100
    a[-1] = a[-1] or 1
elif kind == "low":
    a = [rng.randint(0, 2) for _ in range(n - 1)] + [1]
elif kind == "same":
    c = rng.randint(1, 100)
    a = [c] * n
elif kind == "ends":
    a = [rng.choice([0, 100]) for _ in range(n - 1)] + [rng.choice([1, 100])]
else:
    a = [rng.randint(0, 100) for _ in range(n - 1)] + [rng.randint(1, 100)]
print(n)
print(*a)
