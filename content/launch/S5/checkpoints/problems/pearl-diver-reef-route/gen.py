import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, t, rocks = A[1], A[2], A[3], A[4]
rows = []
for i in range(r):
    row = ""
    for j in range(c):
        corner = (i, j) in ((0, 0), (r - 1, c - 1))
        row += "#" if not corner and rng.randint(1, 100) <= rocks else str(rng.randint(0, 9))
    rows.append(row)
print(r, c, t)
for row in rows:
    print(row)
