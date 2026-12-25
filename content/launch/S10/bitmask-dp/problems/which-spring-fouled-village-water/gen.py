import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
def row(mask, a, b):
    rows.append((a, b, "".join("1" if mask >> i & 1 else "0" for i in range(n))))
full = (1 << n) - 1
if kind == "random":
    for _ in range(m):
        row(rng.randint(0, full), rng.randint(1, 20), rng.randint(1, 20))
elif kind == "single":
    for i in range(m):
        row(1 << (i % n), rng.randint(1, 30), rng.randint(1, 30))
elif kind == "lopsided":
    for i in range(min(n, m)):
        row(1 << i, rng.randint(50, 90), 1)
    for _ in range(m - min(n, m)):
        row(rng.randint(0, full), rng.randint(20, 60), rng.randint(20, 60))
elif kind == "bits":
    b = 0
    while (1 << b) < n and len(rows) < m:
        row(sum(1 << i for i in range(n) if i >> b & 1), rng.randint(100, 200), rng.randint(100, 200))
        b += 1
    while len(rows) < m:
        row(1 << rng.randrange(n), rng.randint(20, 60), rng.randint(1, 9))
elif kind == "twins":
    for _ in range(m):
        x = rng.randint(0, full)
        x = (x & ~2) | ((x & 1) << 1)
        row(x, rng.randint(1, 20), rng.randint(1, 20))
elif kind == "big":
    for i in range(m):
        x = 1 << i if i < n else rng.randint(0, full)
        row(x, rng.randint(999000, 1000000), rng.randint(999000, 1000000))
elif kind == "equal":
    for i in range(m):
        x = 1 << i if i < n else rng.randint(0, full)
        row(x, 7, 7)
rng.shuffle(rows)
print(n, len(rows))
for a, b, s in rows:
    print(a, b, s)
