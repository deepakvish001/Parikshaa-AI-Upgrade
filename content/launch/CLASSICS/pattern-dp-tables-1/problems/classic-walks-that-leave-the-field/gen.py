import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind == "tiny":
    rows, cols, moves = rng.randint(1, 3), rng.randint(1, 3), rng.randint(0, 9)
elif kind == "line":
    rows, cols, moves = 1, rng.randint(2, 6), rng.randint(2, 9)
    if seed % 2:
        rows, cols = cols, rows
elif kind == "small":
    rows, cols, moves = rng.randint(2, 6), rng.randint(2, 6), rng.randint(3, 9)
elif kind == "deep":
    rows, cols, moves = rng.randint(7, 12), rng.randint(7, 12), rng.randint(1, 8)
elif kind == "short":
    rows, cols, moves = rng.randint(1, 2), rng.randint(1, 2), rng.randint(6, 9)
elif kind == "big":
    rows, cols, moves = rng.randint(30, 50), rng.randint(30, 50), rng.randint(150, 200)
elif kind == "strip":
    rows, cols, moves = rng.randint(1, 2), 50, 200
    if seed % 2:
        rows, cols = cols, rows
else:
    rows, cols, moves = 50, 50, 200
r, c = rng.randint(1, rows), rng.randint(1, cols)
if kind == "deep":
    r, c = (rows + 1) // 2, (cols + 1) // 2
if kind == "full":
    r, c = 25 + seed % 2, 25 + seed // 2 % 2
if kind == "corner":
    r, c = 50, 1
print(rows, cols, moves, r, c)
