import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
if kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "midstar":
    up = [1] + [2] * (n - 2)
elif kind == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
else:
    up = [rng.randint(1, i - 1) for i in range(2, n + 1)]
label = list(range(2, n + 1))
if kind not in ("path", "star", "midstar"):
    rng.shuffle(label)
name = [0, 1] + label
pairs = []
for i in range(2, n + 1):
    p, q = name[up[i - 2]], name[i]
    pairs.append((p, q) if rng.random() < 0.5 else (q, p))
rng.shuffle(pairs)
for p, q in pairs:
    print(p, q)
lucky = rng.randint(1, n)
for v in range(1, n + 1):
    if kind == "onlyone":
        x, y = (1, rng.randint(0, 5)) if v == lucky else (0, rng.randint(0, 5))
    elif kind == "recall":
        x, y = (rng.randint(0, 2), 97)
    elif kind == "nocall":
        x, y = (rng.randint(1, 30), 0)
    elif kind == "path" or kind == "star":
        x, y = (rng.choice((0, 0, 0, 1)), rng.randint(0, 3))
    else:
        x = rng.randint(0, 60)
        y = rng.randint(0, 99 - x)
    if v == lucky and x == 0:
        x, y = 1, min(y, 98)
    print(x, y)
