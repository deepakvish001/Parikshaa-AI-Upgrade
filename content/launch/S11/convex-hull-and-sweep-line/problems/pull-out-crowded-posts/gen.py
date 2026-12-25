import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
B = 3 * 10**7
k = min(k, 3)
n = max(n, k + 2)
pts = []
if kind == "tiny":
    pts = [(rng.randint(0, 4), rng.randint(0, 4)) for _ in range(n)]
elif kind == "small":
    pts = [(rng.randint(-20, 20), rng.randint(-20, 20)) for _ in range(n)]
elif kind == "line":
    pts = [(rng.randint(0, 40), 3) for _ in range(n)]
elif kind == "column":
    pts = [(-2, rng.randint(0, 40)) for _ in range(n)]
elif kind == "clumps":
    centres = [(rng.randint(-100, 100), rng.randint(-100, 100)) for _ in range(3)]
    for _ in range(n):
        c = rng.choice(centres)
        pts.append((c[0] + rng.randint(-3, 3), c[1] + rng.randint(-3, 3)))
elif kind == "far":
    pts = [(rng.choice([-B, 0, B]) + rng.randint(-1, 0) * (rng.random() < 0.3), rng.choice([-B, B])) for _ in range(n)]
    pts = [(max(-B, x), y) for x, y in pts]
elif kind == "random":
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind in ("planted", "plantedcol", "plantedrow"):
    step = 2 * B // (n + 2)
    for i in range(n - 6):
        v = -B + step * i
        if kind == "plantedcol":
            pts.append((5, v))
        elif kind == "plantedrow":
            pts.append((v, 5))
        else:
            pts.append((v, rng.randint(-B, B)))
    for i in range(3):
        base = pts[rng.randrange(len(pts))]
        pts.append((base[0] + 1 + i, base[1]))
        pts.append((base[0], base[1] + 2 + i))
elif kind == "grid":
    side = int(n**0.5) + 1
    pts = [(-B + 500000 * (i % side), -B + 500000 * (i // side)) for i in range(n)]
    for i in range(3):
        a = rng.randrange(n)
        pts[a] = (pts[a][0] + 200000, pts[a][1])
elif kind == "same":
    pts = [(B, -B)] * n
rng.shuffle(pts)
print(n, k)
for p in pts:
    print(*p)
