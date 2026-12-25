import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
pts = []
if kind in ("small", "dups", "sparse"):
    W, H = rng.randint(2, 9), rng.randint(2, 9)
    if kind == "sparse":
        n = rng.randint(0, 3)
    pts = [(rng.randint(0, W), rng.randint(0, H)) for _ in range(n)]
    if kind == "dups" and pts:
        pts = [rng.choice(pts[: max(1, len(pts) // 3)]) for _ in range(len(pts))] + pts[:2]
elif kind == "wide":
    W, H = 30, rng.randint(3, 6)
    pts = [(rng.randint(0, W), rng.randint(0, H)) for _ in range(n)]
elif kind == "tall":
    H, W = 30, rng.randint(3, 6)
    pts = [(rng.randint(0, W), rng.randint(0, H)) for _ in range(n)]
elif kind == "rows":
    W, H = 12, 12
    pts = [(rng.randint(0, W), rng.choice([3, 8])) for _ in range(n)]
elif kind == "random":
    W, H = B, B
    pts = [(rng.randint(0, W), rng.randint(0, H)) for _ in range(n)]
elif kind == "lattice":
    side = int(n**0.5)
    step = B // side
    W, H = step * side, step * side
    pts = [(i * step, j * step) for i in range(side) for j in range(side)]
    for _ in range(3):
        pts.pop(rng.randrange(len(pts)))
elif kind == "frame":
    W, H = B, B - 7
    pts = [(rng.choice([0, 1, W - 1, W]), rng.randint(0, H)) for _ in range(n // 2)]
    pts += [(rng.randint(0, W), rng.choice([0, 1, H - 1, H])) for _ in range(n - n // 2)]
elif kind == "onecolumn":
    W, H = B, B
    pts = [(B // 2, rng.randint(0, H)) for _ in range(n)]
elif kind == "rowsbig":
    W, H = B, B
    pts = [(rng.randint(0, W), rng.choice([B // 4, B // 2, 3 * B // 4])) for _ in range(n)]
elif kind == "band":
    W, H = B, 1000
    pts = [(rng.randint(0, W), rng.randint(0, H)) for _ in range(n)]
elif kind == "none":
    W, H = rng.randint(1, B), rng.randint(1, B)
rng.shuffle(pts)
print(W, H, len(pts))
for p in pts:
    print(*p)
