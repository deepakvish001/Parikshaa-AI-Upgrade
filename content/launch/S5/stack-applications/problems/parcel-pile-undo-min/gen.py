# Args: seed q mode [wmax]. Prints one test: q commands (+ w, -, u, ?), weights in 1..wmax (default 10^9).
# Modes:
#   random  pushes, pops, undos and questions mixed (default)
#   tall    about a third pushes first, then mostly '?': a slow scan of the pile per '?' runs out of time
#   waves   long runs of pushes, long runs of pops, then long runs of undos that put the parcels back
#   dups    weights from 1..3 only, so the lightest weight is often there twice (catches '<' instead of '<=')
#   empty   a small pile: many pops and undos on an empty pile or with nothing left to undo
#   chain   runs of several undos in a row after a mix of pushes and pops
#   heavytop  a light parcel at the bottom, heavier ones above; take heavy ones off, undo, then ask:
#           a parcel put back by undo must not become the lightest; weights have different digit counts
# The generator replays the commands on a model pile, so it can often push a weight below the current
# lightest one (the answer then changes a lot). The caller keeps q * (digits of wmax + 3) under 900 KB.
import random
import sys

args = sys.stdin.readline().split()
seed, q, mode = int(args[0]), int(args[1]), args[2] if len(args) > 2 else "random"
wmax = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)

pile, hist, cmds = [], [], []


def do(c, w=0):
    if c == "+":
        pile.append(w)
        hist.append(("+", w))
        cmds.append(f"+ {w}")
    elif c == "-":
        if pile:
            hist.append(("-", pile.pop()))
        cmds.append("-")
    elif c == "u":
        if hist:
            k, x = hist.pop()
            if k == "+":
                pile.pop()
            else:
                pile.append(x)
        cmds.append("u")
    else:
        cmds.append("?")


def weight():
    if mode == "dups":
        return rng.randint(1, 3)
    r = rng.random()
    if pile and r < 0.3:
        low = min(pile[-50:])  # a cheap guess of a small weight near the top
        return rng.randint(max(1, low // 2), max(1, low))
    if r < 0.4:
        return rng.choice([1, wmax, 128, 1000 if wmax >= 1000 else wmax])
    return rng.randint(1, wmax)


if mode == "tall":
    for _ in range(q // 3):
        do("+", weight())
    while len(cmds) < q:
        r = rng.random()
        do("?" if r < 0.9 else "-" if r < 0.95 else "u")
elif mode == "waves":
    while len(cmds) < q:
        for _ in range(rng.randint(1, 300)):
            do("+", weight())
        for _ in range(rng.randint(1, 400)):
            do(rng.choice(["-", "-", "-", "?"]))
        for _ in range(rng.randint(1, 400)):
            do(rng.choice(["u", "u", "u", "?"]))
elif mode == "heavytop":
    while len(cmds) < q:
        while pile:
            do("-")
        low = rng.randint(1, 9)
        do("+", low)
        for _ in range(rng.randint(1, 4)):
            do("+", rng.randint(10, wmax))
        for _ in range(rng.randint(1, 3)):
            do("-")
            do("?")
            do("u")
            do("?")
else:
    p = {"random": (0.3, 0.3, 0.15), "dups": (0.35, 0.3, 0.15), "empty": (0.15, 0.35, 0.3), "chain": (0.3, 0.25, 0.25)}[mode]
    while len(cmds) < q:
        r = rng.random()
        if r < p[0]:
            do("+", weight())
        elif r < p[0] + p[1]:
            do("-")
        elif r < p[0] + p[1] + p[2]:
            for _ in range(rng.randint(1, 6) if mode == "chain" else 1):
                do("u")
        else:
            do("?")
cmds = cmds[:q]
if "?" not in cmds:
    cmds[-1] = "?"
print(q)
print("\n".join(cmds))
