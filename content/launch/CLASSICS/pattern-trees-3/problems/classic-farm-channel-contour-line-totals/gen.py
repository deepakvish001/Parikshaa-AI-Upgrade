import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, hi = A[1], A[2], A[3]
L = [0] * (n + 1)
R = [0] * (n + 1)
if kind in ("random", "deep"):
    free = [(1, 0), (1, 1)]
    for i in range(2, n + 1):
        if kind == "deep":
            j = rng.randint(max(0, len(free) - 3), len(free) - 1)
        else:
            j = rng.randrange(len(free))
        free[j], free[-1] = free[-1], free[j]
        p, side = free.pop()
        (R if side else L)[p] = i
        free.append((i, 0))
        free.append((i, 1))
else:
    for i in range(2, n + 1):
        if kind == "left":
            L[i - 1] = i
        elif kind in ("right", "heavy"):
            R[i - 1] = i
        elif kind == "zigzag":
            (L if i % 2 == 0 else R)[i - 1] = i
        elif kind == "complete":
            (L if i % 2 == 0 else R)[i // 2] = i
        elif kind == "leftspine":
            if i % 2 == 0:
                R[i - 1] = i
            else:
                L[i - 2] = i
        else:
            if i % 2 == 0:
                L[i - 1] = i
            else:
                R[i - 2] = i
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
rows = [None] * (n + 1)
for i in range(1, n + 1):
    v = hi if kind == "heavy" else rng.randint(0, hi)
    rows[name[i]] = (v, name[L[i]] if L[i] else 0, name[R[i]] if R[i] else 0)
print(n)
for r in rows[1:]:
    print(*r)
