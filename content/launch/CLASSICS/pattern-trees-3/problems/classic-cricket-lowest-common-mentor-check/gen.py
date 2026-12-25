import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = [0] * (n + 1)
R = [0] * (n + 1)
up = [0] * (n + 1)
tree = kind.split("_")[0]
if tree in ("random", "deep"):
    free = [(1, 0), (1, 1)]
    for i in range(2, n + 1):
        if tree == "deep":
            j = rng.randint(max(0, len(free) - 3), len(free) - 1)
        else:
            j = rng.randrange(len(free))
        free[j], free[-1] = free[-1], free[j]
        p, side = free.pop()
        (R if side else L)[p] = i
        up[i] = p
        free.append((i, 0))
        free.append((i, 1))
else:
    for i in range(2, n + 1):
        if tree == "path":
            p = i - 1
            if rng.random() < 0.5:
                L[p] = i
            else:
                R[p] = i
        elif tree == "complete":
            p = i // 2
            (L if i % 2 == 0 else R)[p] = i
        else:
            if i % 2 == 0:
                p = max(1, i - 2)
                R[p] = i
            else:
                p = i - 1
                L[p] = i
        up[i] = p
shirt = rng.sample(range(1, max(2 * n, 10) + 1) if n < 100 else range(1, 10**6 + 1), n)
used = set(shirt)
missing = []
x = 1
while len(missing) < 2:
    if x not in used:
        missing.append(x)
    x += 1
want = kind.split("_")[1]
i = rng.randint(1, n)
j = rng.randint(1, n)
if want == "deep":
    i, j = n, max(1, n - 1)
if want == "top":
    i, j = 1, n
a, b = shirt[i - 1], shirt[j - 1]
if want == "same":
    b = a
elif want == "up":
    j = i
    for _ in range(rng.randint(1, 4)):
        j = up[j] or 1
    b = shirt[j - 1]
elif want == "onea":
    a = missing[0]
elif want == "oneb":
    b = missing[0]
elif want == "none":
    a, b = missing
elif want == "nonesame":
    a = b = missing[0]
if rng.random() < 0.5:
    a, b = b, a
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
rows = [None] * (n + 1)
for k in range(1, n + 1):
    rows[name[k]] = (shirt[k - 1], name[L[k]] if L[k] else 0, name[R[k]] if R[k] else 0)
print(n, a, b)
for r in rows[1:]:
    print(*r)
