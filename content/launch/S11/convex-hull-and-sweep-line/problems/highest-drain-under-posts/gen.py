import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
B = 10**7
pts = []
if kind == "small":
    pts = [(rng.randint(-5, 5), rng.randint(-6, 6)) for _ in range(n)]
elif kind == "samex":
    pts = [(rng.choice([-3, 0, 4]), rng.randint(-9, 9)) for _ in range(n)]
elif kind == "flat":
    a, b = rng.randint(-2, 2), rng.randint(-5, 5)
    for _ in range(n):
        x = rng.randint(-8, 8)
        pts.append((x, a * x + b + (rng.randint(1, 4) if rng.random() < 0.4 else 0)))
elif kind == "bowl":
    pts = [(x, x * x + rng.choice([0, 0, 1, 7])) for x in (rng.randint(-6, 6) for _ in range(n))]
elif kind == "cap":
    pts = [(x, -x * x) for x in (rng.randint(-6, 6) for _ in range(n))]
elif kind == "big":
    pts = [(rng.choice([-B, B, rng.randint(-B, B)]), rng.choice([-B, B, rng.randint(-B, B)])) for _ in range(n)]
elif kind == "bigbowl":
    step = 2 * B // n
    for i in range(n):
        x = -B + step * i + rng.randrange(step)
        pts.append((x, int(x * x / B) - B + rng.randint(0, 3)))
elif kind == "bigcap":
    step = 2 * B // n
    for i in range(n):
        x = -B + step * i
        pts.append((x, B - int(x * x / B)))
    pts[n // 2] = (pts[n // 2][0], -B)
elif kind == "random":
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind == "columns":
    xs = [rng.randint(-B, B) for _ in range(50)]
    pts = [(rng.choice(xs), rng.randint(-B, B)) for _ in range(n)]
rng.shuffle(pts)
lo = min(p[0] for p in pts)
hi = max(p[0] for p in pts)
print(len(pts), q)
for x, y in pts:
    print(x, y)
asks = [rng.randint(lo, hi) for _ in range(q)]
asks[0] = lo
asks[-1] = hi
print(*asks)
