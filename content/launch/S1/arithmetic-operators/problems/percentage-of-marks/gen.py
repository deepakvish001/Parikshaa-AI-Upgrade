# Args: seed tlo thi [mode]. Prints "o t" with t in tlo..thi and 0 <= o <= t.
# Modes: range (default, o is any value in 0..t), full (o = t), zero (o = 0),
# edges (t is tlo or thi, o is 0 or t), near (o is t - 1, or 0 when t is 1).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    t = rng.choice([tlo, thi])
    o = rng.choice([0, t])
else:
    t = rng.randint(tlo, thi)
    if mode == "full":
        o = t
    elif mode == "zero":
        o = 0
    elif mode == "near":
        o = max(t - 1, 0)
    else:
        o = rng.randint(0, t)
print(o, t)
