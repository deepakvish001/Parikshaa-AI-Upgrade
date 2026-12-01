# Args: seed q [mode]. Prints one test: q commands.
# Modes: random (default, about 60% pushes), pushfirst (all pushes, then all deliveries),
#        alternate (+, -, +, -, ...), waves (a burst of pushes, then a burst of deliveries, again and again),
#        empties (many deliveries on an empty line), drip (one push, a few deliveries, keeps crate A small).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
cmds = []
size = 0


def push():
    cmds.append("+ %d" % rng.randint(1, 10**6))


if mode == "pushfirst":
    h = q // 2
    for _ in range(h):
        push()
    for _ in range(q - h):
        cmds.append("-")
elif mode == "alternate":
    for i in range(q):
        if i % 2 == 0:
            push()
        else:
            cmds.append("-")
elif mode == "waves":
    while len(cmds) < q:
        b = rng.randint(1, max(1, q // 20))
        for _ in range(min(b, q - len(cmds))):
            push()
        d = rng.randint(1, max(1, q // 20))
        for _ in range(min(d, q - len(cmds))):
            cmds.append("-")
elif mode == "empties":
    for _ in range(q):
        if rng.random() < 0.3:
            push()
        else:
            cmds.append("-")
elif mode == "drip":
    while len(cmds) < q:
        push()
        for _ in range(min(rng.randint(0, 2), q - len(cmds))):
            cmds.append("-")
else:
    for _ in range(q):
        if rng.random() < 0.6:
            push()
        else:
            cmds.append("-")
cmds = cmds[:q]
if "-" not in cmds:
    cmds[-1] = "-"
print(q)
print("\n".join(cmds))
