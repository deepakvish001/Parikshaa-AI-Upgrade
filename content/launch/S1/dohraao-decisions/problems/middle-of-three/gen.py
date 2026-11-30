# Args: seed [mode]. Prints "a b c": 3 different whole numbers from -1000000000 to 1000000000.
# Modes: small (default, from -100 to 100), any (the full range), top (all within 1000 of 10^9),
# bottom (all within 1000 of -10^9), wide (one near -10^9, one near 10^9, one anywhere), in a random order.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "small"
rng = random.Random(seed)
B = 1000000000
while True:
    if mode == "any":
        v = [rng.randint(-B, B) for _ in range(3)]
    elif mode == "top":
        v = [rng.randint(B - 1000, B) for _ in range(3)]
    elif mode == "bottom":
        v = [rng.randint(-B, -B + 1000) for _ in range(3)]
    elif mode == "wide":
        v = [rng.randint(-B, -B + 1000), rng.randint(B - 1000, B), rng.randint(-B, B)]
    else:
        v = [rng.randint(-100, 100) for _ in range(3)]
    if len(set(v)) == 3:
        break
rng.shuffle(v)
print(*v)
