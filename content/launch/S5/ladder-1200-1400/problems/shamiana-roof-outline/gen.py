# Args: seed n maxx maxh mode. Prints one test; roofs have 0 <= l < r <= maxx and 1 <= h <= maxh.
# Modes: random, nested (roofs inside each other like a step pyramid), touch (roofs that end exactly
#        where another starts, often with the same height: no point must be printed there), equal
#        (many roofs of the same height), short (many narrow roofs: many points), wide (a few wide
#        tall roofs over many low ones: few points but many roofs to look at for each position),
#        clusters (separate small groups of overlapping roofs with heights 1..3: repeated heights
#        in every group, so a set of heights or a point at every event goes wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxx, maxh = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
out = []
for i in range(n):
    if mode == "clusters":
        base = 12 * ((i // 4) % max(1, maxx // 12))
        l = base + rng.randint(0, 8)
        r = rng.randint(l + 1, base + 10)
        h = rng.randint(1, 3)
    elif mode == "nested":
        c = maxx // 2
        w = rng.randint(1, max(1, c - 1))
        l, r = c - w, c + w
        h = max(1, maxh - (w * maxh) // max(1, c))
    elif mode == "touch":
        l = rng.randint(0, maxx - 1)
        r = min(maxx, l + rng.randint(1, 5))
        h = rng.choice([1, 2, maxh])
    elif mode == "equal":
        l = rng.randint(0, maxx - 1)
        r = rng.randint(l + 1, min(maxx, l + max(1, maxx // 10)))
        h = maxh
    elif mode == "short":
        l = rng.randint(0, maxx - 1)
        r = min(maxx, l + rng.randint(1, 3))
        h = rng.randint(1, maxh)
    elif mode == "wide" and i < max(1, n // 100):
        l = rng.randint(0, max(0, maxx // 10))
        r = rng.randint(maxx - maxx // 10, maxx)
        r = max(r, l + 1)
        h = maxh
    else:
        l = rng.randint(0, maxx - 1)
        r = rng.randint(l + 1, maxx)
        h = rng.randint(1, maxh if mode != "wide" else max(1, maxh // 2))
    out.append((l, r, h))
print(n)
print("\n".join(f"{l} {r} {h}" for l, r, h in out))
