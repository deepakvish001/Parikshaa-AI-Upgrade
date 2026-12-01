# Args: seed q [mode]. Prints one test: q commands.
# Modes: random (default: k up to 5), bigk (k up to 10^9), bulk (many adds, then a few huge sells),
#        drain (sells that often find the pile empty), mixed (k small or huge at random).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
cmds = []
for i in range(q):
    if mode == "bulk":
        if i < q - max(1, q // 50):
            cmds.append("add %d" % rng.randint(1, 10**6))
        else:
            cmds.append("sell %d" % rng.randint(q // 100 + 1, 10**9))
        continue
    p_add = {"drain": 0.3}.get(mode, 0.55)
    if rng.random() < p_add:
        cmds.append("add %d" % rng.randint(1, 10**6))
    else:
        if mode == "bigk":
            k = rng.randint(10**8, 10**9)
        elif mode == "mixed" or mode == "drain":
            k = rng.choice([rng.randint(1, 3), rng.randint(1, 10**9)])
        else:
            k = rng.randint(1, 5)
        cmds.append("sell %d" % k)
print(q)
print("\n".join(cmds))
