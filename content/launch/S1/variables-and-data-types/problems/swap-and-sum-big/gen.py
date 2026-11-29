# Args: seed mode [digits]. Prints the 2 distances p and q, each in 1..10^18.
# Modes: max (both 10^18), edges (each 1 or 10^18), near (both within 10^6 of 10^18),
# big (both from 10^17 to 10^18), digits (each from 1 to 10^digits - 1).
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), args[1]
rng = random.Random(seed)
TOP = 10 ** 18
if mode == "max":
    vals = [TOP, TOP]
elif mode == "edges":
    vals = [rng.choice([1, TOP]) for _ in range(2)]
elif mode == "near":
    vals = [rng.randint(TOP - 10 ** 6, TOP) for _ in range(2)]
elif mode == "big":
    vals = [rng.randint(10 ** 17, TOP) for _ in range(2)]
else:
    d = int(args[2])
    vals = [rng.randint(1, min(TOP, 10 ** d - 1)) for _ in range(2)]
print(" ".join(str(v) for v in vals))
