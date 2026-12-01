# Args: seed [mode]. Prints one whole number d with -10 <= d <= 20.
# Modes: any (default), week (d from 1 to 7), outside (d not in 1..7), edges (d is -10, -1, 0, 1, 7, 8 or 20).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "week":
    d = rng.randint(1, 7)
elif mode == "outside":
    d = rng.choice([rng.randint(-10, 0), rng.randint(8, 20)])
elif mode == "edges":
    d = rng.choice([-10, -1, 0, 1, 7, 8, 20])
else:
    d = rng.randint(-10, 20)
print(d)
