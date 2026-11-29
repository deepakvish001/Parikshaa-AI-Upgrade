# Args: seed q [mode]. Prints one test.
# Modes: random (default), side (only side berths SL/SU), ends (the first or last berth of a block),
#        late (berths after the first block, 9..72).
import random
import sys

args = sys.stdin.readline().split()
seed, q = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
berths = []
for _ in range(q):
    block = rng.randint(0, 8)
    if mode == "side":
        b = 8 * block + rng.choice([7, 8])
    elif mode == "ends":
        b = 8 * block + rng.choice([1, 8])
    elif mode == "late":
        b = rng.randint(9, 72)
    else:
        b = rng.randint(1, 72)
    berths.append(b)
print(q)
print(" ".join(map(str, berths)))
