# Args: seed [mode]. Prints one whole number n with 1 <= n <= 1000.
# Modes: any (default, 1..1000), small (1..20), large (900..1000), max (exactly 1000).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    n = rng.randint(1, 20)
elif mode == "large":
    n = rng.randint(900, 1000)
elif mode == "max":
    n = 1000
else:
    n = rng.randint(1, 1000)
print(n)
