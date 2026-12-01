# Args: seed t nmin nmax [mode]. Prints t chains of answer copies; each has n in nmin..nmax copies in a
# random order (head + next[]), marks in 0..100 and a cut-off x in 0..101.
# Modes: random (default), allbelow (x = 101: every copy is below x), nonebelow (x = 0: no copy is),
#        lastbelow (the last copy is below x and some copy before it is not: the cut matters),
#        ties (many copies have exactly x marks), frontup (the first copy is not below x, so the head moves),
#        mix (each chain picks one of the other modes).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "allbelow", "nonebelow", "lastbelow", "ties", "frontup"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "allbelow":
        x = 101
    elif m == "nonebelow":
        x = 0
    else:
        x = rng.randint(1, 100)
    seq = [rng.randint(0, 100) for _ in range(n)]
    if m == "ties":
        seq = [x if rng.random() < 0.5 else rng.randint(0, 100) for _ in range(n)]
    if m in ("lastbelow", "frontup") and n >= 2:
        x = max(x, 1)
        if m == "lastbelow":
            seq[-1] = rng.randint(0, x - 1)
            k = rng.randint(0, n - 2)
            seq[k] = rng.randint(x, 100)
        else:
            seq[0] = rng.randint(x, 100)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    marks = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for k, b in enumerate(order):
        marks[b] = seq[k]
        nxt[b] = order[k + 1] if k + 1 < n else 0
    out.append(f"{n} {order[0]} {x}")
    out.append(" ".join(map(str, marks[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
