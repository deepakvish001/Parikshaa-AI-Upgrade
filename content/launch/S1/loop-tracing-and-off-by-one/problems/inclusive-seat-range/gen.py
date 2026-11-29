# Args: seed [mode]. Prints "f l" with 1 <= f <= l <= 10^6.
# Modes: any (default), small (l <= 60), large (a long row: l - f >= 500000), max (f = 1, l near 10^6),
# single (f = l).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    f = rng.randint(1, 60)
    l = rng.randint(f, 60)
elif mode == "large":
    f = rng.randint(1, 400000)
    l = rng.randint(f + 500000, 1000000)
elif mode == "max":
    f = 1
    l = rng.randint(990000, 1000000)
elif mode == "single":
    f = rng.randint(1, 1000000)
    l = f
else:
    f = rng.randint(1, 1000000)
    l = rng.randint(f, 1000000)
print(f, l)
