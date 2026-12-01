# Args: seed q dmax pmax [mode]. Prints one test.
# Modes: random (default), border (d is next to a slab border: 0, 1, 6, 7, 8, 9, 29, 30, 31, 32),
#        cheap (p is at most 50, so the cap often decides), rich (p is pmax, so the cap rarely decides),
#        long (d is within 1000 of dmax).
import random
import sys

args = sys.stdin.readline().split()
seed, q, dmax, pmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
borders = [b for b in [0, 1, 6, 7, 8, 9, 29, 30, 31, 32] if b <= dmax]
lines = [str(q)]
for _ in range(q):
    if mode == "border":
        d, p = rng.choice(borders), rng.randint(1, pmax)
    elif mode == "cheap":
        d, p = rng.randint(0, dmax), rng.randint(1, min(pmax, 50))
    elif mode == "rich":
        d, p = rng.randint(0, dmax), pmax
    elif mode == "long":
        d, p = rng.randint(max(0, dmax - 1000), dmax), rng.randint(1, pmax)
    else:
        d, p = rng.randint(0, dmax), rng.randint(1, pmax)
    lines.append(f"{d} {p}")
print("\n".join(lines))
