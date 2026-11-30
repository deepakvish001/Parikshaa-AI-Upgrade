# Args: seed t mode. Prints one test.
# Modes: random (corners anywhere in 0..10^9), small (corners in 0..20), big (width and height at least 50000,
# so the area passes 2^31), thin (one side is 1, the other is huge), max (every rectangle is 0 0 10^9 10^9).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9


def side(lo, hi, min_len):
    a = rng.randint(lo, hi - min_len)
    b = rng.randint(a + min_len, hi)
    return a, b


rows = []
for _ in range(t):
    if mode == "small":
        x1, x2 = side(0, 20, 1)
        y1, y2 = side(0, 20, 1)
    elif mode == "big":
        x1, x2 = side(0, M, 50000)
        y1, y2 = side(0, M, 50000)
    elif mode == "thin":
        if rng.random() < 0.5:
            x1 = rng.randint(0, M - 1); x2 = x1 + 1
            y1, y2 = side(0, M, M // 2)
        else:
            y1 = rng.randint(0, M - 1); y2 = y1 + 1
            x1, x2 = side(0, M, M // 2)
    elif mode == "max":
        x1, y1, x2, y2 = 0, 0, M, M
    else:
        x1, x2 = side(0, M, 1)
        y1, y2 = side(0, M, 1)
    rows.append(f"{x1} {y1} {x2} {y2}")
print(t)
print("\n".join(rows))
