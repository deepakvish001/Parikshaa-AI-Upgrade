# Args: seed [mode]. Prints one whole number t with -20 <= t <= 55.
# Modes: any (default), cold (t < 18), hot (t > 26), edges (t next to a band edge or a bound), high (t from 45 to 55).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "cold":
    t = rng.randint(-20, 17)
elif mode == "hot":
    t = rng.randint(27, 55)
elif mode == "edges":
    t = rng.choice([-20, -19, 17, 18, 19, 25, 26, 27, 54, 55])
elif mode == "high":
    t = rng.randint(45, 55)
else:
    t = rng.randint(-20, 55)
print(t)
