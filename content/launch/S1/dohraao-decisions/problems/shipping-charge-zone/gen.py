# Args: seed [mode]. Prints "z g": a capital letter z and a weight g with 1 <= g <= 30000.
# Modes: any (default; z is usually A, B or C, g up to 3000), edges (g next to a 500 g step or a bound),
# big (g from 25000 to 30000), bad (z is a letter from D to Z).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
good = ["A", "B", "C"]
bad = [chr(x) for x in range(ord("D"), ord("Z") + 1)]
if mode == "bad":
    z = rng.choice(bad)
elif mode == "any":
    z = rng.choice(good * 4 + bad[:2])
else:
    z = rng.choice(good)
if mode == "edges":
    g = rng.choice([1, 499, 500, 501, 999, 1000, 1001, 1500, 1501, 29999, 30000])
elif mode == "big":
    g = rng.randint(25000, 30000)
else:
    g = rng.randint(1, 3000)
print(z, g)
