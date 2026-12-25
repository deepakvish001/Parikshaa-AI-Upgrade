import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, q, kind = A[1], A[2], A[3]
print(rows, q)
for r in range(rows):
    if kind in ("big", "bigq"):
        row = [100000] * 8 if kind == "big" else [rng.randint(90000, 100000) for _ in range(8)]
    elif kind == "neg":
        row = [rng.randint(-100000, -1) for _ in range(8)]
    elif kind == "tie":
        row = [rng.randint(0, 1) for _ in range(8)]
    elif kind == "flat":
        row = [1] * 8
    else:
        row = [rng.randint(-20, 20) for _ in range(8)]
    print(*row)
left_over = 10000
for i in range(q):
    if kind in ("big", "bigq"):
        h = rng.randint(rows // 2, rows // 2 + 10) if rows > 20 else rng.randint(1, rows)
    else:
        h = rng.randint(1, rows)
    two = rng.randint(1, 4) == 1 and left_over > 0
    if two:
        h = min(h, left_over, rng.randint(1, 8))
        left_over -= h
    left = rng.randint(1, 8)
    w = rng.randint(1, 9 - left)
    if kind in ("big", "bigq"):
        left, w = 1, 8
    if two:
        print(2, h, left, w, *[rng.randint(1, rows) for _ in range(h)])
    else:
        print(1, h, left, w)
