import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, c, kind = A[1], A[2], A[3], A[4]
def value():
    if kind == "low":
        return rng.randint(0, c)
    if kind == "spiky":
        return rng.randint(0, c * min(n, 5)) if rng.random() < 0.2 else 0
    if kind == "full":
        return c
    if kind == "zero":
        return 0
    return rng.randint(0, 2 * c)
a = [min(10**9, value()) for _ in range(n)]
if kind == "wrap":
    a = [0] * n
print(n, q, c)
changes = []
if kind == "wrap":
    half = max(1, min(n // 3, 20000))
    for i in range(q):
        j = (i % half) + 1 if i % 2 == 0 else n - (i % half)
        changes.append((j, min(10**9, c + rng.randint(0, c))))
elif kind == "edge":
    for i in range(q):
        j = rng.randint(1, n)
        changes.append((j, min(10**9, rng.choice([0, c, c + 1, c - 1, c * n if c * n < 10**9 else 10**9]))))
else:
    for i in range(q):
        changes.append((rng.randint(1, n), min(10**9, value())))
print(*a)
for j, x in changes:
    print(j, x)
