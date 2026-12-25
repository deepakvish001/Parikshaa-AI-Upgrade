# Args: seed q maxk [mode]. Prints one test: q commands "+ k", "- k" or "?" (a removal never
# takes more dabbas than are waiting).
# Modes: random (default), drip (+ then - of the same small size, many ?), waves (a big +, then
#        removals that end exactly when crate B runs dry, then more +), asks (many ?),
#        tail (the last commands leave crate A full and never ask for it again), mixed,
#        askpeak (small removals, then one huge + followed by ?, so the largest single command is a ?).
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxk = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
cmds = []
count = 0


def add(k):
    global count
    cmds.append("+ %d" % k)
    count += k


def rem(k):
    global count
    cmds.append("- %d" % k)
    count -= k


while len(cmds) < q:
    m = mode
    if m == "mixed":
        m = rng.choice(["random", "drip", "waves", "asks", "tail"])
    r = rng.random()
    if m == "asks" and r < 0.5:
        cmds.append("?")
    elif m == "drip":
        if count == 0 or r < 0.4:
            add(rng.randint(1, max(1, maxk // 100)))
        elif r < 0.7:
            rem(rng.randint(1, count) if count <= maxk else rng.randint(1, maxk))
        else:
            cmds.append("?")
    elif m == "waves":
        if count == 0 or r < 0.35:
            add(rng.randint(1, maxk))
        else:
            rem(min(count, maxk, rng.randint(1, maxk)))
    elif m == "tail" and len(cmds) > q * 0.8:
        add(rng.randint(1, maxk))
    else:
        if r < 0.1:
            cmds.append("?")
        elif count == 0 or r < 0.55:
            add(rng.randint(1, maxk))
        else:
            rem(rng.randint(1, min(count, maxk)))
cmds = cmds[:q]
if mode == "askpeak":
    # small commands, then crates emptied, then the biggest carry of the test is made by a question
    cmds = []
    count = 0
    while len(cmds) < q - 3:
        r = rng.random()
        if count == 0 or r < 0.45:
            add(rng.randint(1, max(1, maxk // 1000)))
        elif r < 0.85:
            rem(rng.randint(1, count))
        else:
            cmds.append("?")
    if count:
        rem(count)
    add(maxk)
    cmds.append("?")
print(len(cmds))
print("\n".join(cmds))
