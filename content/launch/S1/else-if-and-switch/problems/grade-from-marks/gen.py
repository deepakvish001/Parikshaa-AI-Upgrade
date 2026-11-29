# Args: seed [mode]. Prints one whole number m with 0 <= m <= 100.
# Modes: any (default), edges (a mark on or next to a grade line: 0, 32, 33, 59, 60, 74, 75, 89, 90, 100),
# high (m from 90 to 100), band (m in one random band, not on its edges).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "edges":
    m = rng.choice([0, 32, 33, 59, 60, 74, 75, 89, 90, 100])
elif mode == "high":
    m = rng.randint(90, 100)
elif mode == "band":
    lo, hi = rng.choice([(1, 31), (34, 58), (61, 73), (76, 88), (91, 99)])
    m = rng.randint(lo, hi)
else:
    m = rng.randint(0, 100)
print(m)
