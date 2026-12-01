# Args: seed n R [mode]. Prints one test: n diyas with coordinates in -R..R.
# Modes: random (default), column (most diyas on a few vertical lines, so the strip is crowded
#        and many diyas share an x), line (all diyas on one horizontal line), corners (two far
#        clusters at opposite corners, so differences reach 2 * 10^6), dup (two diyas share a spot),
#        grid (a jittered grid, many near-equal distances).
import random
import sys

args = sys.stdin.readline().split()
seed, n, R = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
pts = []
if mode == "column":
    cols = [rng.randint(-R, R) for _ in range(3)]
    ys = rng.sample(range(-R, R + 1), n)
    for i in range(n):
        if rng.random() < 0.9:
            pts.append((rng.choice(cols) + rng.randint(-1, 1), ys[i]))
        else:
            pts.append((rng.randint(-R, R), ys[i]))
elif mode == "twocols":
    # Two neighbouring vertical columns. Inside a column the diyas are `gap` apart; the one
    # close pair crosses the columns at the very bottom. In x order the two diyas of that pair
    # are n / 2 places apart, so a strip kept in x order and checked 7 places ahead misses it.
    half = n // 2
    gap = max(4, (2 * R) // (half + 1))
    x0 = rng.randint(-R, R - 1)
    base = -R
    pts = [(x0, base + gap * i) for i in range(half)]
    pts += [(x0 + 1, base + 1)] + [(x0 + 1, base + gap * i + gap // 2) for i in range(1, n - half)]
elif mode == "line":
    y = rng.randint(-R, R)
    xs = rng.sample(range(-R, R + 1), n)
    pts = [(x, y) for x in xs]
elif mode == "corners":
    k = n // 2
    for _ in range(k):
        pts.append((-R + rng.randint(0, R // 100), -R + rng.randint(0, R // 100)))
    for _ in range(n - k):
        pts.append((R - rng.randint(0, R // 100), R - rng.randint(0, R // 100)))
elif mode == "dup":
    pts = [(rng.randint(-R, R), rng.randint(-R, R)) for _ in range(n - 1)]
    pts.append(rng.choice(pts))
elif mode == "grid":
    side = max(1, int(n ** 0.5))
    step = max(3, (2 * R) // (side + 1))
    for i in range(n):
        gx, gy = i % side, i // side
        pts.append((-R + step * (gx + 1) + rng.randint(-1, 1), -R + step * (gy + 1) + rng.randint(-1, 1)))
else:
    pts = [(rng.randint(-R, R), rng.randint(-R, R)) for _ in range(n)]
pts = [(max(-R, min(R, x)), max(-R, min(R, y))) for x, y in pts]
rng.shuffle(pts)
print(n)
print("\n".join(f"{x} {y}" for x, y in pts))
