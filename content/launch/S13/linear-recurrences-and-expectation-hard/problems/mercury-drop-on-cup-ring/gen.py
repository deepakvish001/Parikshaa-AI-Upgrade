import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, top = A[1], A[2], A[3]
s = rng.randint(1, n - 1)
rows = []
for i in range(1, n):
    if kind == "same":
        row = [top] * 4
    elif kind == "forward":
        row = [1, 1, top, top]
    elif kind == "back":
        row = [top, top, 1, 1]
    elif kind == "over":
        # likes jumps of two: often passes over the hole
        row = [top, 1, 1, top]
    elif kind == "middle":
        # always pushed to the far side of the ring
        row = [1, 1, top, top] if 2 * i < n else [top, top, 1, 1]
    else:
        row = [rng.randint(1, top) for _ in range(4)]
    rows.append(row)
if kind == "near":
    s = rng.choice([1, 2, n - 1, n - 2])
print(n, s)
for row in rows:
    print(*row)
