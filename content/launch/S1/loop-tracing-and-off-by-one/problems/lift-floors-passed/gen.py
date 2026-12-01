# Args: seed [mode]. Prints "a b" with -5 <= a, b <= 200.
# Modes: any (default), near (b within 6 floors of a), down (a > b), up (a < b), far (one end near -5,
# the other near 200, in a random direction), same (a == b).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
a = rng.randint(-5, 200)
b = rng.randint(-5, 200)
if mode == "near":
    b = min(200, max(-5, a + rng.randint(-6, 6)))
elif mode == "down" or mode == "up":
    if a == b:
        if b > -5:
            b = b - 1
        else:
            a = a + 1
    if (mode == "down") != (a > b):
        a, b = b, a
elif mode == "far":
    a, b = rng.randint(-5, 0), rng.randint(195, 200)
    if rng.randint(0, 1) == 1:
        a, b = b, a
elif mode == "same":
    b = a
print(a, b)
