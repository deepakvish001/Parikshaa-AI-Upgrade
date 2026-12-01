# Args: seed [mode]. Prints one whole number n with -10^18 <= n <= 10^18.
# Modes: any (default), small (-10..10), wide (|n| from 2^31 to 10^18, too big for a 32-bit int),
# big (|n| within 1000 of 10^18), edges (0, 1, -1, the 32-bit edges and their neighbours, or +-10^18).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
LIM = 10 ** 18
if mode == "small":
    n = rng.randint(-10, 10)
elif mode == "wide":
    n = rng.randint(2 ** 31, LIM) * rng.choice([1, -1])
elif mode == "big":
    n = (LIM - rng.randint(0, 1000)) * rng.choice([1, -1])
elif mode == "edges":
    n = rng.choice([0, 1, -1, 2 ** 31 - 1, 2 ** 31, -(2 ** 31), -(2 ** 31) - 1, 2 ** 32, LIM, -LIM])
else:
    n = rng.randint(-LIM, LIM)
print(n)
