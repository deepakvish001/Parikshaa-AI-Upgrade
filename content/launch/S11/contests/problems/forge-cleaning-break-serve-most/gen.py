import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
d = rng.randint(1, max(1, T // 2))
if kind == "long":
    d = rng.randint(max(1, T // 2), T)
rows = []
for i in range(n):
    l = rng.randint(0, T - 1)
    r = rng.randint(l + 1, T)
    p = rng.randint(1, r - l)
    if kind == "tight":
        p = r - l
    elif kind == "short":
        r = min(T, l + rng.randint(1, max(1, T // 5)))
        p = rng.randint(1, r - l)
    elif kind == "late":
        l = rng.randint(0, max(0, T // 4))
        r = rng.randint(l + 1, max(l + 1, T // 2))
        p = r - l
    elif kind == "same":
        l, r, p = 0, T, max(1, T // 2)
    elif kind == "mixed":
        p = rng.randint(max(1, (r - l) // 2), r - l)
    rows.append((l, r, p))
print(n, T, d)
for row in rows:
    print(*row)
