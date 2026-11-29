# Args: seed t [mode]. Prints one test: t coach codes.
# Modes: random (default), nonum (most codes have no number), gn (most codes are GN),
#        twodigit (numbers 10..99, many ending in 0), onedigit (numbers 1..9).
import random
import sys

args = sys.stdin.readline().split()
seed, t = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
classes = ["S", "B", "A", "H", "GN"]
lines = [str(t)]
for _ in range(t):
    cls = "GN" if mode == "gn" and rng.random() < 0.7 else rng.choice(classes)
    r = rng.random()
    if mode == "nonum":
        num = 0 if r < 0.7 else rng.randint(1, 99)
    elif mode == "twodigit":
        num = rng.randint(1, 9) * 10 if r < 0.5 else rng.randint(10, 99)
    elif mode == "onedigit":
        num = rng.randint(1, 9) if r < 0.9 else 0
    else:
        num = 0 if r < 0.15 else rng.randint(1, 99)
    lines.append(cls + (str(num) if num > 0 else ""))
print("\n".join(lines))
