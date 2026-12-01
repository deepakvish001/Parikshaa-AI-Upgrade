# Args: seed cap q pput ptake [mode]. Prints one test: a rack of size cap and q commands.
# Each command is put (chance pput %), take (chance ptake %) or top (the rest).
# Plate numbers are 1..10^9.
# Modes: random (default);
#        fillfull: puts until the rack is full, then one more put, then takes past empty, in rounds
#                  (hits the full-by-one and the empty-take mistakes);
#        small: plate numbers 1..9 so repeats are common.
import random
import sys

args = sys.stdin.readline().split()
seed, cap, q, pput, ptake = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
hi = 9 if mode == "small" else 10**9

cmds = []
if mode == "fillfull":
    while len(cmds) < q:
        for _ in range(cap + 1):
            cmds.append(f"put {rng.randint(1, hi)}")
        cmds.append("top")
        for _ in range(cap + 2):
            cmds.append("take")
    cmds = cmds[:q]
else:
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= pput:
            cmds.append(f"put {rng.randint(1, hi)}")
        elif r <= pput + ptake:
            cmds.append("take")
        else:
            cmds.append("top")
print(cap, q)
print("\n".join(cmds))
