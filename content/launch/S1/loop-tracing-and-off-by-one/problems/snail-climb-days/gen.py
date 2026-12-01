# Args: seed [mode]. Prints "h u d" with 1 <= h <= 10^18 and 0 <= d < u <= 10^9.
# Modes: small (default: h up to 1000, u up to 50), exact (small, h - u is a multiple of u - d),
# top (small, u >= h: out on day 1), large (h from 10^17 to 10^18, any u and d),
# slow (h near 10^18, u - d from 1 to 10: an answer near 10^17 or more).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
if mode == "exact":
    u = rng.randint(2, 50)
    d = rng.randint(0, u - 1)
    k = rng.randint(1, 40)
    h = u + k * (u - d)
elif mode == "top":
    u = rng.randint(1, 1000)
    d = rng.randint(0, u - 1)
    h = rng.randint(1, u)
elif mode == "large":
    u = rng.randint(1, 10 ** 9)
    d = rng.randint(0, u - 1)
    h = rng.randint(10 ** 17, 10 ** 18)
elif mode == "slow":
    u = rng.randint(10 ** 8, 10 ** 9)
    d = u - rng.randint(1, 10)
    h = rng.randint(10 ** 18 - 10 ** 12, 10 ** 18)
else:
    u = rng.randint(1, 50)
    d = rng.randint(0, u - 1)
    h = rng.randint(1, 1000)
print(h, u, d)
