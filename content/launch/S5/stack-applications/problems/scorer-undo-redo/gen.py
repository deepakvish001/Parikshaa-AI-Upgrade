# Args: seed q pnew pundo [mode]. Prints q scorer commands: a new ball (chance pnew %:
# "run x" with x in 0..6, or "out" one time in eight), undo (chance pundo %), or redo (the rest).
# Modes: random (default);
#        branch: rounds of balls, a few undos, then ONE new ball, then redos (a redo after a
#                new ball must do nothing: catches a redo stack that is not cleared);
#        zigzag: rounds of balls, undo all of them and more, redo all of them and more,
#                then undo again (catches redo that does not go back on the undo stack,
#                and undo on an empty stack).
import random
import sys

args = sys.stdin.readline().split()
seed, q, pnew, pundo = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def ball():
    return "out" if rng.random() < 0.125 else f"run {rng.choice([0, 1, 1, 2, 4, 6, 3, 5])}"


cmds = []
if mode == "branch":
    while len(cmds) < q:
        for _ in range(rng.randint(1, 8)):
            cmds.append(ball())
        for _ in range(rng.randint(1, 4)):
            cmds.append("undo")
        cmds.append(ball())
        for _ in range(rng.randint(1, 3)):
            cmds.append("redo")
elif mode == "zigzag":
    while len(cmds) < q:
        k = rng.randint(1, 10)
        for _ in range(k):
            cmds.append(ball())
        cmds += ["undo"] * (k + rng.randint(0, 2))
        cmds += ["redo"] * (k + rng.randint(0, 2))
        cmds += ["undo"] * rng.randint(0, k)
else:
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= pnew:
            cmds.append(ball())
        elif r <= pnew + pundo:
            cmds.append("undo")
        else:
            cmds.append("redo")
cmds = cmds[:q]
print(q)
print("\n".join(cmds))
