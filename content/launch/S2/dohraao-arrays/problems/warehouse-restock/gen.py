# Args: seed t n idlo idhi qhi [mode]. Prints one test file with t tests of n records each.
# Modes: split (default: r sits among the totals, so some ids are low and some are not),
#        allok (r = 1, nothing is below it), alllow (r = 10^9, every id that appears is low),
#        edge (r equals the total of one id, so "below" and "at" differ),
#        vary (each test has a random size from 1 to n).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, idlo, idhi, qhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "split"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    recs = [(rng.randint(idlo, idhi), rng.randint(1, qhi)) for _ in range(size)]
    totals = {}
    for i, q in recs:
        totals[i] = totals.get(i, 0) + q
    vals = sorted(totals.values())
    if mode == "allok":
        r = 1
    elif mode == "alllow":
        r = 10**9
    elif mode == "edge":
        r = rng.choice(vals)
    else:
        r = vals[rng.randint(0, len(vals) - 1)] + rng.randint(0, 1)
    lines.append(f"{size} {r}")
    for i, q in recs:
        lines.append(f"{i} {q}")
print("\n".join(lines))
