import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, w, k, kind = A[1], A[2], A[3], A[4]
if kind in ("rand", "zero", "odd", "one", "twoodd", "late"):
    total = h * w
    k = min(k, total)
    picks = rng.sample(range(total), k)
    cells = [(p // w + 1, p % w + 1) for p in picks]
elif kind == "path":
    w = h
    cells = []
    for i in range(1, h + 1):
        cells.append((i, i))
        if i < h:
            cells.append((i + 1, i))
    cells = cells[:k]
elif kind == "star":
    h = 1
    cells = [(1, j) for j in range(1, min(w, k) + 1)]
    rng.shuffle(cells)
elif kind == "dense":
    side = 1
    while side * side < k:
        side += 1
    cells = [(i // side + 1, i % side + 1) for i in range(k)]
    rng.shuffle(cells)
    cells = [(r, c) for r, c in cells]
k = len(cells)
a = [rng.randint(0, 1) for _ in range(h)]
b = [rng.randint(0, 1) for _ in range(w)]
if kind == "zero":
    a = [0] * h
    b = [0] * w
elif kind == "odd":
    a = [1] * h
    b = [1] * w
    if (h + w) % 2:
        b[-1] = 0
elif kind == "one":
    b = [0] * w
    a = [0] * h
    a[rng.randrange(h)] = 1
elif kind in ("twoodd", "late", "path", "star", "dense"):
    rows = [0] * h
    cols = [0] * w
    for r, c in cells:
        if rng.randint(0, 1):
            rows[r - 1] ^= 1
            cols[c - 1] ^= 1
    a, b = rows, cols
print(h, w, k)
print(*a)
print(*b)
for r, c in cells:
    print(r, c)
