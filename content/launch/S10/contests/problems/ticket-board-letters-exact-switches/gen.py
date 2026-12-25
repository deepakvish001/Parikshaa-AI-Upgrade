import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = A[2]
n = rng.randint(1, top)
if kind == "max":
    n = top
u = rng.randint(0, n)
k = rng.randint(0, n - 1)
if kind == "zero":
    k = 0
    u = rng.choice([0, n, rng.randint(0, n)])
elif kind == "full":
    k = n - 1
    u = rng.choice([n // 2, (n + 1) // 2, rng.randint(0, n)])
elif kind == "tight":
    m = rng.randint(0, n - 1)
    u = min(n, max(0, (m + 1) // 2 + rng.randint(-1, 1)))
    k = m
elif kind == "heavy":
    u = rng.randint(n // 2, n)
    k = min(n - 1, max(0, 2 * (n - u) + rng.randint(-2, 1)))
elif kind == "possible":
    u = rng.randint(1, max(1, n - 1))
    u = min(u, n)
    most = min(2 * min(u, n - u), n - 1)
    k = rng.randint(0 if most == 0 else 1, most)
print(n, u, k)
