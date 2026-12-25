import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6
top = 6 if n <= 8 else big
rows = []
for i in range(n):
    rows.append([rng.randint(1, top), rng.randint(0, top), rng.randint(0, top)])
if kind in ("cw", "ccw", "cwtie", "cwbig"):
    for i in range(n):
        j = (i + 1) % n
        lo, hi = sorted(rng.sample(range(0, top + 1), 2))
        if kind == "cwbig":
            lo, hi = rng.randint(big - 1000, big - 500), rng.randint(big - 499, big)
            rows[i][0] = big
        if kind == "ccw":
            rows[j][1], rows[i][2] = hi, lo
        else:
            rows[j][1], rows[i][2] = lo, hi
    if kind == "cwtie":
        i = rng.randrange(n)
        rows[(i + 1) % n][1] = rows[i][2]
elif kind == "zero":
    for row in rows:
        row[1] = 0
elif kind == "equal":
    rows = [[5, 3, 3] for _ in range(n)]
elif kind == "two":
    rows = [[1, rng.choice([1, 2]), rng.choice([1, 2])] for _ in range(n)]
elif kind == "max":
    rows = [[big, big, big] for _ in range(n)]
print(n)
for row in rows:
    print(*row)
