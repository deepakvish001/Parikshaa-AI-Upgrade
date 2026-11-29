# Args: seed [mode] [size]. Prints "a t f" with 1 <= t <= 10^6, 0 <= a <= t and f in {0, 1}.
# Modes: any (default), near75 / near60 (a is 1 below, at, or 1 above the smallest a that reaches the limit).
# Sizes: small (t up to 100, default) or large (t from 900000 to 1000000).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
size = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
t = rng.randint(1, 100) if size == "small" else rng.randint(900000, 1000000)
if mode == "near75":
    a = (75 * t + 99) // 100 + rng.choice([-1, 0, 0, 1])
elif mode == "near60":
    a = (60 * t + 99) // 100 + rng.choice([-1, 0, 0, 1])
else:
    a = rng.randint(0, t)
a = max(0, min(t, a))
f = rng.randint(0, 1)
if mode == "near60" and rng.random() < 0.7:
    f = 1
print(a, t, f)
