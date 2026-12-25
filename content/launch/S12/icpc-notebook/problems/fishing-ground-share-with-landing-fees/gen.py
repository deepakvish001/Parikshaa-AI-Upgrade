import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
W, H = 1000, 1000
if kind in ("tiny", "tinyfee"):
    W, H = rng.randint(2, 8), rng.randint(2, 8)
if kind == "thin":
    W, H = 1000, 1
taken = set()
rows = []
room = (W + 1) * (H + 1)
n = min(n, room)
while len(rows) < n:
    x, y = rng.randint(0, W), rng.randint(0, H)
    f, own = rng.randint(0, 200000), rng.randint(0, 1)
    if kind == "tiny":
        f = 0
    elif kind == "tinyfee":
        f = rng.randint(0, 20)
    elif kind == "plain":
        f = 0
    elif kind == "grid":
        x, y, f = 100 * rng.randint(0, 10), 100 * rng.randint(0, 10), 10000 * rng.randint(0, 2)
        n = min(n, 100)
    elif kind == "line":
        y, f = 500, rng.randint(0, 5000)
    elif kind == "dear":
        f = rng.choice([0, 1000000])
    elif kind == "ours":
        own = 1
    elif kind == "rivals":
        own = 0
    elif kind == "one":
        own = 1 if not rows else 0
    elif kind == "most":
        own = 0 if len(rows) % 10 == 0 else 1
        f = rng.randint(0, 2000)
    elif kind == "bowl":
        x = rng.randint(0, 1000)
        y = x * x // 1000
        f, own = rng.randint(0, 100), 1
    if (x, y) not in taken:
        taken.add((x, y))
        rows.append((x, y, f, own))
print(W, H, len(rows))
for row in rows:
    print(*row)
