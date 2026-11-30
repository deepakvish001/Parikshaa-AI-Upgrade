# Args: seed [mode]. Prints one whole number u with 0 <= u <= 1000000.
# Modes: small (default, u from 0 to 100), edges (u next to a slab edge), big (u from 900000 to 1000000), any (the full range).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
if mode == "edges":
    u = rng.choice([0, 1, 9, 10, 11, 12, 24, 25, 26, 27, 49, 50, 51, 52])
elif mode == "big":
    u = rng.randint(900000, 1000000)
elif mode == "any":
    u = rng.randint(0, 1000000)
else:
    u = rng.randint(0, 100)
print(u)
