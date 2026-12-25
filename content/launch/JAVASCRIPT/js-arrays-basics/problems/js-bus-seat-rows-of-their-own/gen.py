import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, q, kind = A[1], A[2], A[3], A[4]
print(rows, cols, q)
col = rng.randint(1, cols)
for i in range(q):
    r = rng.randint(1, rows)
    c = rng.randint(1, cols)
    if kind == "column":
        c = col
    elif kind == "corner":
        r = rng.choice([1, rows])
        c = rng.choice([1, cols])
    elif kind == "sweep":
        r, c = i // cols % rows + 1, i % cols + 1
    print(r, c, rng.choice("ABCDEFGH"))
