# Args: seed q [mode]. Prints one test: q commands '+ x', '-' and '?'.
# Modes: random (default), common (every x is a multiple of one big number, so the gcd stays big),
#        drift (the common factor changes over time, so the answer changes as old batches leave),
#        empty (the line is often empty), anti (a long line first, then many questions: kills the rescan),
#        wave (fill, ask, drain, ask, again: many moves between the stacks).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
G = rng.choice([720720, 997 * 991, 2 ** 20, 3 ** 12, 510510])
size = 0
cmds = []


def value(i):
    if mode in ("common", "anti"):
        return G * rng.randint(1, 10**9 // G)
    if mode == "drift":
        f = [12, 30, 42, 60, 210][(i * 5) // max(1, q)]
        return f * rng.randint(1, 50)
    if mode == "random":
        return rng.choice([2, 3, 6, 10, 15]) * rng.randint(1, 200)
    return rng.randint(1, 10**9)


for i in range(q):
    if mode == "anti":
        if i < q * 2 // 5:
            c = "+"
        else:
            c = "?"
    elif mode == "wave":
        phase = (i // 400) % 3
        c = "+" if phase == 0 else ("?" if rng.random() < 0.5 else "-")
    elif mode == "empty":
        c = rng.choice(["+", "-", "-", "?"])
    else:
        c = rng.choice(["+", "+", "-", "?"])
    if c == "+":
        cmds.append(f"+ {value(i)}")
        size += 1
    elif c == "-":
        cmds.append("-")
        size = max(0, size - 1)
    else:
        cmds.append("?")
print(q)
print("\n".join(cmds))
