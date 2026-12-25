import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, A[2])
    k = rng.randint(1, n)
    a = rng.randint(0, max(0, n // k - 1))
    b = rng.randint(a, min(n, a + rng.randint(0, n)))
elif kind == "tight":
    k = rng.randint(1, max(1, A[2] // 3))
    g = rng.randint(0, 2)
    n = min(A[2], k * (g + 1) + rng.randint(0, 2))
    k = min(k, n)
    a = min(g, n)
    b = min(n, a + rng.randint(0, 1))
elif kind == "anya":
    n = rng.randint(1, A[2])
    k = rng.randint(1, n)
    a = rng.randint(0, n)
    b = rng.randint(a, n)
elif kind == "big":
    n = A[2]
    k = rng.randint(n // 20, n // 3)
    a = rng.randint(0, 1)
    b = a + rng.randint(2, 8)
elif kind == "fixed":
    n, k, a, b = A[2], A[3], A[4], A[5]
print(n, k, a, b)
