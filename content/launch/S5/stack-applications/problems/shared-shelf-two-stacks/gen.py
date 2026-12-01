# Args: seed cap q pput pa [mode]. Prints one test: a shelf of cap slots and q commands.
# A command is a put (chance pput %) or a take; it is Aman's (chance pa %) or Bilal's.
# Book numbers are 1..10^9.
# Modes: random (default);
#        lopsided: rounds where ONE person fills the whole shelf, then one extra put each,
#                  then takes past empty (catches fixed halves, an early FULL, a wrong index);
#        fill: rounds that fill the shelf from both sides to exactly cap, then one more put,
#              then take everything from both sides.
import random
import sys

args = sys.stdin.readline().split()
seed, cap, q, pput, pa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def book():
    return rng.randint(1, 10**9)


cmds = []
if mode == "lopsided":
    while len(cmds) < q:
        who = rng.choice("AB")
        for _ in range(cap):
            cmds.append(f"put {who} {book()}")
        cmds.append(f"put A {book()}")
        cmds.append(f"put B {book()}")
        for _ in range(cap + 1):
            cmds.append(f"take {who}")
        cmds.append(f"take {'B' if who == 'A' else 'A'}")
elif mode == "fill":
    while len(cmds) < q:
        k = rng.randint(0, cap)
        for _ in range(k):
            cmds.append(f"put A {book()}")
        for _ in range(cap - k):
            cmds.append(f"put B {book()}")
        cmds.append(f"put {rng.choice('AB')} {book()}")
        for _ in range(k + 1):
            cmds.append("take A")
        for _ in range(cap - k + 1):
            cmds.append("take B")
else:
    for _ in range(q):
        who = "A" if rng.randint(1, 100) <= pa else "B"
        if rng.randint(1, 100) <= pput:
            cmds.append(f"put {who} {book()}")
        else:
            cmds.append(f"take {who}")
cmds = cmds[:q]
print(cap, q)
print("\n".join(cmds))
