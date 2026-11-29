# Args: seed [mode]. Prints one whole number n with 0 <= n <= 10^18.
# Modes: any (default, 0..10^18), small (0..1000), pow (exactly 2^k - 1, the value where < and <= differ),
# large (10^17..10^18), max (exactly 10^18).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    n = rng.randint(0, 1000)
elif mode == "pow":
    n = 2 ** rng.randint(1, 59) - 1
elif mode == "large":
    n = rng.randint(10 ** 17, 10 ** 18)
elif mode == "max":
    n = 10 ** 18
else:
    n = rng.randint(0, 10 ** 18)
print(n)
