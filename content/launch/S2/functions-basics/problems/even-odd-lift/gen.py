# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), negodd (only negative odd floors), zeros (about half the floors are 0),
#        pairs (each floor n is followed by -n), odd (only odd floors), even (only even floors).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick_parity(want_odd):
    v = rng.randint(lo, hi)
    if (v % 2 == 1) != want_odd:
        v = v + 1 if v + 1 <= hi else v - 1
    return v


floors = []
while len(floors) < t:
    if mode == "negodd":
        v = rng.randint(lo, min(hi, -1))
        if v % 2 == 0:
            v = v + 1 if v + 1 <= -1 else v - 1
        floors.append(v)
    elif mode == "zeros":
        floors.append(0 if rng.random() < 0.5 else rng.randint(lo, hi))
    elif mode == "pairs":
        v = rng.randint(max(lo, -hi), min(hi, -lo))
        floors.append(v)
        if len(floors) < t:
            floors.append(-v)
    elif mode == "odd":
        floors.append(pick_parity(True))
    elif mode == "even":
        floors.append(pick_parity(False))
    else:
        floors.append(rng.randint(lo, hi))
print(str(t) + "\n" + "\n".join(map(str, floors)))
