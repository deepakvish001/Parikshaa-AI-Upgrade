import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, xm, gm = A[1], A[2], A[3], A[4]
x = [rng.randint(0, xm) for _ in range(n)]
g = []
for i in range(n - 1):
    a, b = rng.randint(0, gm), rng.randint(0, gm)
    g.append((min(a, b), max(a, b)))
if kind == "rigid":
    g = [(a, a) for a, b in g]
elif kind == "free":
    g = [(0, gm)] * (n - 1)
elif kind == "same":
    x = [rng.randint(0, xm)] * n
    g = [(rng.randint(1, gm), gm)] * (n - 1)
elif kind == "down":
    x = sorted(x, reverse=True)
elif kind == "up":
    x = sorted(x)
elif kind == "ends":
    x = [xm if i < n // 2 else 0 for i in range(n)]
    g = [(0, rng.randint(0, gm)) for _ in range(n - 1)]
elif kind == "zigzag":
    x = [xm if i % 2 else 0 for i in range(n)]
elif kind == "late":
    x = [xm // 2] * n
    for i in range(n - n // 8 - 1, n):
        x[i] = 0
    g = [(0, gm)] * (n - 1)
elif kind == "flat":
    g = [(0, 0)] * (n - 1)
print(n)
print(*x)
for a, b in g:
    print(a, b)
