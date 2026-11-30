# Args: seed n mode. Prints one test.
# Modes: random (hub and points anywhere in -10^9..10^9), small (coords in -5..5: many ties and duplicates),
# ties (coords in -50..50), far (hub near one corner, points near the other corners: distances near 4 * 10^9,
# past 2^31), revtie (points on a few diamonds around the hub, listed with x and y going DOWN, so the input
# order is the opposite of the tie rule), corners (every point is one of the 4 corners of the square).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9


def clamp(v):
    return max(-M, min(M, v))


pts = []
if mode == "small":
    hx, hy = rng.randint(-5, 5), rng.randint(-5, 5)
    pts = [(rng.randint(-5, 5), rng.randint(-5, 5)) for _ in range(n)]
elif mode == "ties":
    hx, hy = rng.randint(-50, 50), rng.randint(-50, 50)
    pts = [(rng.randint(-50, 50), rng.randint(-50, 50)) for _ in range(n)]
elif mode == "far":
    sx, sy = rng.choice([-1, 1]), rng.choice([-1, 1])
    hx, hy = sx * (M - rng.randint(0, 1000)), sy * (M - rng.randint(0, 1000))
    for _ in range(n):
        cx, cy = rng.choice([(-sx, -sy), (-sx, sy), (sx, -sy), (-sx, -sy)])
        pts.append((cx * (M - rng.randint(0, 10**6)), cy * (M - rng.randint(0, 10**6))))
elif mode == "revtie":
    hx, hy = rng.randint(-1000, 1000), rng.randint(-1000, 1000)
    radii = [rng.randint(1, 10**6) for _ in range(8)]
    for _ in range(n):
        r = rng.choice(radii)
        dx = rng.randint(-r, r)
        dy = (r - abs(dx)) * rng.choice([-1, 1])
        pts.append((hx + dx, hy + dy))
    pts.sort(key=lambda p: (-p[0], -p[1]))
elif mode == "corners":
    hx, hy = rng.randint(-M, M), rng.randint(-M, M)
    pts = [(rng.choice([-M, M]), rng.choice([-M, M])) for _ in range(n)]
else:
    hx, hy = rng.randint(-M, M), rng.randint(-M, M)
    pts = [(rng.randint(-M, M), rng.randint(-M, M)) for _ in range(n)]
pts = [(clamp(x), clamp(y)) for x, y in pts]
print(hx, hy, n)
print("\n".join(f"{x} {y}" for x, y in pts))
