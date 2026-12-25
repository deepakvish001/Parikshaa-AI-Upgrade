import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "ends":
    a, b = 1, n
elif kind == "adjacent":
    a = rng.randint(1, n - 1)
    b = a + 1
elif kind == "last":
    a, b = n - 1, n
elif kind == "low":
    a = rng.randint(1, max(1, n // 4))
    b = rng.randint(a + 1, max(a + 1, n // 2))
    b = min(b, n)
elif kind == "high":
    b = n
    a = rng.randint(max(1, n - 5), n - 1)
elif kind == "power":
    p = 1
    while p * 2 < n:
        p *= 2
    a, b = p, p + 1
else:
    a, b = sorted(rng.sample(range(1, n + 1), 2))
print(n, a, b)
