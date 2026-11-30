# Args: seed q mode. Prints one test: q commands (join name, serve, size), names of 1 to 8
# lowercase letters.
# Modes:
#   random - about half join, a third serve, the rest size
#   empty  - many serve commands on an empty line (NOBODY; Java poll() returns null)
#   long   - the first half are joins, the second half serves (a long line served from the front)
#   same   - names from a list of only 3, so repeats are everywhere
#   size   - many size commands mixed with joins and serves
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
abc = "abcdefghijklmnopqrstuvwxyz"


def name(lo, hi):
    return "".join(rng.choice(abc) for _ in range(rng.randint(lo, hi)))


pool = [name(2, 6) for _ in range(3)]
cmds = []
for i in range(q):
    r = rng.random()
    if mode == "long":
        kind = "join" if i < q // 2 else ("serve" if r < 0.95 else "size")
    elif mode == "empty":
        kind = "join" if r < 0.3 else ("serve" if r < 0.85 else "size")
    elif mode == "size":
        kind = "join" if r < 0.4 else ("serve" if r < 0.6 else "size")
    else:
        kind = "join" if r < 0.5 else ("serve" if r < 0.83 else "size")
    if kind == "join":
        if mode == "same":
            cmds.append("join " + rng.choice(pool))
        elif mode == "long":
            cmds.append("join " + name(1, 3))
        else:
            cmds.append("join " + name(1, 6))
    else:
        cmds.append(kind)
print(q)
print("\n".join(cmds))
