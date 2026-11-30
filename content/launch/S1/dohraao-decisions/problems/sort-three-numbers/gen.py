# Args: seed [mode]. Prints "a b c", 3 whole numbers from -10^9 to 10^9.
# Modes: small (default: each from -5 to 5, so equal numbers are common),
#        big (each anywhere in the full range), lastmin (big, all different, the smallest one last).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
L = 10**9
if mode == "big":
    a, b, c = (rng.randint(-L, L) for _ in range(3))
elif mode == "lastmin":
    x, y, z = sorted(rng.sample(range(-L, L + 1), 3))
    a, b = rng.choice([(y, z), (z, y)])
    c = x
else:
    a, b, c = (rng.randint(-5, 5) for _ in range(3))
print(a, b, c)
