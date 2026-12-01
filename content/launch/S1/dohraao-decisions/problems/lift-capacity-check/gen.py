# Args: seed [mode]. Prints "p w" with 0 <= p <= 20 and 0 <= w <= 2000.
# Modes: any (default), ok (both limits kept), edges (p and w next to a limit or a bound), big (p and w near the top).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "ok":
    p, w = rng.randint(0, 8), rng.randint(0, 680)
elif mode == "edges":
    p = rng.choice([0, 1, 7, 8, 9, 20])
    w = rng.choice([0, 679, 680, 681, 2000])
elif mode == "big":
    p, w = rng.randint(15, 20), rng.randint(1500, 2000)
else:
    p, w = rng.randint(0, 20), rng.randint(0, 2000)
print(p, w)
