# Args: seed tlo thi [mode]. Prints "o t" with t in tlo..thi and 0 <= o <= t.
# Modes: range (default), full (o = t), zero (o = 0), near (o = t - 1), edges (t is tlo or thi, o is 0, 1 or t).
# A rounding tie (the exact percentage ends in 5 at the third decimal) is never printed: o is moved down until
# it is not a tie (o = 0 is never a tie).
import random
import sys


def tie(o, t):
    return (o * 100000) % t == 0 and (o * 100000 // t) % 10 == 5


args = sys.stdin.readline().split()
seed, tlo, thi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    t = rng.choice([tlo, thi])
    o = rng.choice([0, 1, t]) if t > 1 else rng.choice([0, t])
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
while tie(o, t):
    o -= 1
print(o, t)
