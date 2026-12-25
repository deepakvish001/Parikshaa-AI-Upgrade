import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = A[2]
if kind == "any":
    n = rng.randint(1, top)
    m = rng.randint(1, n)
    a = rng.randint(0, max(0, (n - m) // m))
    b = rng.randint(a, n)
elif kind == "share":
    g = rng.choice([2, 3, 4])
    k = rng.randint(1, max(1, top // g))
    n = g * k
    m = g * rng.randint(1, k)
    a = rng.randint(0, max(0, (n - m) // m))
    b = rng.randint(a, min(n, a + 3))
elif kind == "tight":
    n = rng.randint(2, top)
    m = rng.randint(1, max(1, n // 2))
    a = max(0, (n - m) // m - rng.randint(0, 1))
    b = a + rng.randint(0, 1)
elif kind == "none":
    n = rng.randint(3, top)
    m = rng.randint(1, max(1, n // 3))
    a, b = 0, max(0, (n - m) // m - 1)
elif kind == "free":
    n = top
    m = rng.randint(max(1, top // 3), top)
    a, b = 0, n
elif kind == "fixed":
    n, m = top, A[3]
    a, b = 0, A[4]
a = min(a, n)
b = max(a, min(b, n))
print(n, m, a, b)
