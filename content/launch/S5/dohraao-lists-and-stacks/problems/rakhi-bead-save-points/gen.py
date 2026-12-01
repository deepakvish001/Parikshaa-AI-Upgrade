# Args: seed q cmax mode. Prints one test: q commands on the rakhi string, colours in 1..cmax.
# Modes: random (all four commands mixed),
#        deep (many save points tied one inside another, then long runs of B that unwind them),
#        dup (only a few colours, so most beads repeat a colour already on the string),
#        lazy (B often comes with no save point left, or right after S with no bead in between).
# The last command is always a ?, so the output is never empty.
import random
import sys

args = sys.stdin.readline().split()
seed, q, cmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "dup":
    palette = [rng.randint(1, cmax) for _ in range(min(cmax, 4))]
else:
    palette = None


def colour():
    return rng.choice(palette) if palette else rng.randint(1, cmax)


cmds = []
knots = 0
for i in range(q - 1):
    r = rng.random()
    if mode == "deep":
        phase = (i * 4) // max(1, q - 1)
        if phase < 2:
            op = "+" if r < 0.7 else ("S" if r < 0.9 else "?")
        else:
            op = "B" if r < 0.5 else ("?" if r < 0.85 else "+")
    elif mode == "lazy":
        op = "B" if r < 0.35 else ("S" if r < 0.55 else ("+" if r < 0.8 else "?"))
    else:
        op = "+" if r < 0.5 else ("S" if r < 0.62 else ("B" if r < 0.74 else "?"))
    if op == "+":
        cmds.append(f"+ {colour()}")
    elif op == "S":
        cmds.append("S")
        knots += 1
    elif op == "B":
        cmds.append("B")
        knots = max(0, knots - 1)
    else:
        cmds.append("?")
cmds.append("?")
print(q)
print("\n".join(cmds))
