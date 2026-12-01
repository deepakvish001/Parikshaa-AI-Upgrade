# Args: seed [mode]. Prints one whole number n with 1 <= n <= 100000.
# Modes: any (default, 1..100000), small (1..30), large (90000..100000), max (exactly 100000).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    n = rng.randint(1, 30)
elif mode == "large":
    n = rng.randint(90000, 100000)
elif mode == "max":
    n = 100000
else:
    n = rng.randint(1, 100000)
print(n)
