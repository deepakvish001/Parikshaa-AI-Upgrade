# Args: seed q xmax mode. Prints one test: q commands on the spike.
# Modes: random (pushes, pulls and questions mixed, k from 1 to a bit more than the spike),
#        tall (the spike grows tall first, then mostly questions with k near the height or above it),
#        empty (pulls and questions often hit an empty or very short spike),
#        rich (every slip is near xmax, so the totals pass 2^31 quickly).
# The last command is always a question, so the output is never empty.
import random
import sys

args = sys.stdin.readline().split()
seed, q, xmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

cmds = []
height = 0


def slip():
    if mode == "rich":
        return rng.randint(max(1, xmax - 1000), xmax)
    return rng.randint(1, xmax)


for i in range(q - 1):
    if mode == "tall":
        r = rng.random()
        if i < q // 2:
            op = "+" if r < 0.9 else ("-" if r < 0.95 else "?")
        else:
            op = "?" if r < 0.8 else ("+" if r < 0.9 else "-")
    elif mode == "empty":
        r = rng.random()
        op = "+" if r < 0.3 else ("-" if r < 0.6 else "?")
    else:
        r = rng.random()
        op = "+" if r < 0.5 else ("-" if r < 0.7 else "?")
    if op == "+":
        cmds.append(f"+ {slip()}")
        height += 1
    elif op == "-":
        cmds.append("-")
        height = max(0, height - 1)
    else:
        if mode == "tall":
            k = rng.choice([height, height + 1, max(1, height - rng.randint(0, 5)), rng.randint(1, height + 10)])
        else:
            k = rng.randint(1, height + 3)
        cmds.append(f"? {min(60000, max(1, k))}")
k = rng.randint(1, height + 2)
cmds.append(f"? {min(60000, k)}")
print(q)
print("\n".join(cmds))
