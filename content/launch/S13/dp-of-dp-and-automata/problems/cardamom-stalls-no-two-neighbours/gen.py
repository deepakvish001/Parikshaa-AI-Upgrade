import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
small = n <= 7
if small and kind != "full":
    n = rng.randint(max(1, n - 3), n)
rows = []
for i in range(n):
    a, b = sorted((rng.randint(0, m), rng.randint(0, m)))
    if kind == "zero":
        a = 0
    elif kind == "fixed":
        a = b
        if rng.random() < 0.3:
            a = max(0, b - 1)
    elif kind == "full":
        a, b = 0, m
    elif kind == "ends":
        a, b = (m - 1, m) if i % 3 == 0 else (0, rng.randint(0, 1))
    elif kind == "fall":
        b = m - (m * i) // max(1, n)
        a = max(0, b - (2 if small else m // 2))
    elif kind == "rise":
        b = (m * (i + 1)) // n
        a = max(0, b - (2 if small else m // 2))
    elif kind == "peak":
        a, b = (0, m) if i % 2 == 0 else (0, 1)
    elif kind == "high":
        a, b = m - (1 if small else m // 10), m
    rows.append((a, b))
print(n)
for a, b in rows:
    print(a, b)
