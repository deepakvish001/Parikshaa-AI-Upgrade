import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
cap = [rng.randint(0, 2) for _ in range(n)]
loads = []
for j in range(m):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    loads.append((l, r))
if kind == "short":
    loads = [(l, (l - 1 + rng.randint(0, min(2, n - 1))) % n + 1) for l, _ in loads]
elif kind == "wrap":
    loads = []
    for j in range(m):
        l = rng.randint(max(1, n - n // 4), n)
        r = rng.randint(1, max(1, n // 4))
        loads.append((l, r))
    cap = [rng.randint(0, max(1, 2 * m // n)) for _ in range(n)]
elif kind == "full":
    loads = [(l, (l - 2) % n + 1) for l, _ in loads]
    cap = [rng.randint(0, 1) for _ in range(n)]
elif kind == "zero":
    cap = [0 if rng.random() < 0.8 else rng.randint(1, 3) for _ in range(n)]
elif kind == "big":
    cap = [40000] * n
elif kind == "one":
    cap = [1] * n
    loads = [(l, (l - 1 + rng.randint(0, n // 3)) % n + 1) for l, _ in loads]
elif kind == "late":
    cap = [1] * n
    loads = []
    for j in range(m):
        if j % 2:
            loads.append((n, max(1, n // 2)))
        else:
            l = rng.randint(1, max(1, n // 2))
            loads.append((l, l))
elif kind == "chain":
    cap = [1] * n
    loads = [(n // 2 + 1, n // 2) if j == 0 else ((n // 2 + j - 1) % n + 1, (n // 2 + j) % n + 1) for j in range(m)]
print(n, m)
print(*cap)
for l, r in loads:
    print(l, r)
