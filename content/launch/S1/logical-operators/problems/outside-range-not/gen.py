# Args: seed lo hi [mode]. Prints "x L H": a stretch L..H inside lo..hi (L <= H) and a position x in lo..hi.
# Modes: range (default), inside (L <= x <= H), outside (x < L or x > H), ends (x equals L or H),
# justout (x is L - 1 or H + 1, when that stays in lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    L, H = sorted((rng.randint(lo, hi), rng.randint(lo, hi)))
    if mode == "inside":
        x = rng.randint(L, H)
    elif mode == "ends":
        x = rng.choice([L, H])
    elif mode == "justout":
        x = rng.choice([L - 1, H + 1])
        if not lo <= x <= hi:
            continue
    else:
        x = rng.randint(lo, hi)
        if mode == "outside" and L <= x <= H:
            continue
    break
print(x, L, H)
