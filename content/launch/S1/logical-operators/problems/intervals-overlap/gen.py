# Args: seed lo hi [mode]. Prints 2 lines "a b" and "c d" with lo <= a <= b <= hi and lo <= c <= d <= hi.
# Modes: range (default), overlap, apart, contain (one inside the other), touch (they share only one end),
# edges (every end is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)


def points(k):
    return sorted(rng.randint(lo, hi) for _ in range(k))


if mode == "edges":
    a, b = sorted([rng.choice([lo, hi]), rng.choice([lo, hi])])
    c, d = sorted([rng.choice([lo, hi]), rng.choice([lo, hi])])
elif mode == "overlap":
    p = points(4)
    a, b, c, d = p[0], p[2], p[1], p[3]
elif mode == "apart":
    while True:
        p = points(4)
        if p[1] < p[2]:
            break
    a, b, c, d = p[0], p[1], p[2], p[3]
elif mode == "contain":
    p = points(4)
    a, b, c, d = p[0], p[3], p[1], p[2]
elif mode == "touch":
    p = points(3)
    a, b, c, d = p[0], p[1], p[1], p[2]
else:
    a, b = points(2)
    c, d = points(2)
if mode != "range" and rng.random() < 0.5:
    a, b, c, d = c, d, a, b
print(a, b)
print(c, d)
