# Args: seed [mode]. Prints one whole number n with 1 <= n <= 10^6.
# Modes: any (default), small (1..50), large (900000..10^6), max (exactly 10^6),
# over (65536..200000: the sum no longer fits in an int).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    n = rng.randint(1, 50)
elif mode == "large":
    n = rng.randint(900000, 1000000)
elif mode == "max":
    n = 1000000
elif mode == "over":
    n = rng.randint(65536, 200000)
else:
    n = rng.randint(1, 1000000)
print(n)
