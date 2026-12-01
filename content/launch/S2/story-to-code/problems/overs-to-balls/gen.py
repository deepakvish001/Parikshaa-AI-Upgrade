# Args: seed k omax [mode]. Prints one test.
# Modes: random (default), fives (balls part 4 or 5, many carries), short (only balls, no full over),
#        whole (balls part 0), max (every spell is omax overs and 5 balls).
import random
import sys

args = sys.stdin.readline().split()
seed, k, omax = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = [str(k)]
for _ in range(k):
    if mode == "fives":
        o, b = rng.randint(0, omax), rng.choice([4, 5])
    elif mode == "short":
        o, b = 0, rng.randint(1, 5)
    elif mode == "whole":
        o, b = rng.randint(1, max(1, omax)), 0
    elif mode == "max":
        o, b = omax, 5
    else:
        o, b = rng.randint(0, omax), rng.randint(0, 5)
        if o == 0 and b == 0:
            b = 1
    lines.append(f"{o} {b}")
print("\n".join(lines))
