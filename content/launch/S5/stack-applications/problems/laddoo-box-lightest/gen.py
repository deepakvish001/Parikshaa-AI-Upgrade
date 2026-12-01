# Args: seed q padd psell [mode]. Prints one test with q commands: add (chance padd %),
# sell (chance psell %), light (the rest). The last command is always light, so the output is never empty.
# Modes: random (default, weights 1..10^9); small (weights 1..4: many ties of the lightest);
#        desc (each new weight is a bit smaller than the last: the lightest changes on almost every add);
#        tall (the first half of the commands are adds, the rest are light: a tall pile queried often,
#              which makes a scan of the pile far too slow);
#        drain (rounds of adds with ties, then sells down past empty: old lightest weights must come back).
import random
import sys

args = sys.stdin.readline().split()
seed, q, padd, psell = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def weight():
    if mode == "small":
        return rng.randint(1, 4)
    return rng.randint(1, 10**9)


cmds = []
if mode == "tall":
    for _ in range(q // 2):
        cmds.append(f"add {rng.randint(1, 10**9)}")
    while len(cmds) < q:
        cmds.append("light")
elif mode == "drain":
    while len(cmds) < q:
        k = rng.randint(1, 30)
        base = rng.randint(1, 1000)
        for _ in range(k):
            cmds.append(f"add {base + rng.randint(-3, 3) if base > 3 else rng.randint(1, 6)}")
            if rng.random() < 0.3:
                cmds.append("light")
        for _ in range(k + rng.randint(0, 2)):
            cmds.append("sell")
            cmds.append("light")
    cmds = cmds[:q]
else:
    cur = 10**9
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= padd:
            if mode == "desc":
                cur = max(1, cur - rng.randint(0, 20000))
                cmds.append(f"add {cur}")
            else:
                cmds.append(f"add {weight()}")
        elif r <= padd + psell:
            cmds.append("sell")
        else:
            cmds.append("light")
cmds[-1] = "light"
print(q)
print("\n".join(cmds))
