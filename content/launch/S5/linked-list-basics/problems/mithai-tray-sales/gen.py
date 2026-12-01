# Args: seed t nmin nmax [mode]. Prints t trays; each has n in nmin..nmax boxes with codes 1..10^6
# and q sales, each a valid position in the row at that moment.
# Modes: random (default: q in 1..n, random positions), all (q = n: every box is sold, the answer is EMPTY),
#        front (every sale is position 1), back (every sale is the last position),
#        nearly (q = n - 1: one box is left), mix (each tray picks one of the other modes).
# The sum of n over all trays must stay at most 2000.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "all", "front", "back", "nearly"]

lines = [str(t)]
total = 0
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    total += n
    if m == "all":
        q = n
    elif m == "nearly":
        q = max(1, n - 1)
    else:
        q = rng.randint(1, n)
    a = [rng.randint(1, 10**6) for _ in range(n)]
    ps = []
    for j in range(q):
        length = n - j
        if m == "front":
            ps.append(1)
        elif m == "back":
            ps.append(length)
        else:
            ps.append(rng.randint(1, length))
    lines.append(f"{n} {q}")
    lines.append(" ".join(map(str, a)))
    lines.append(" ".join(map(str, ps)))
assert total <= 2000, total
print("\n".join(lines))
