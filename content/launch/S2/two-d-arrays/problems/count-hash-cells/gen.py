# Args: seed n m pct [mode]. Prints one test.
# Modes: random (default: each cell is '#' with chance pct %), tie (every row has the same number of
# '#', about pct % of m, in random places), lastbest (random, then the last row gets one more '#' than
# the best row so far, if there is room).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, pct = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
rows = []
if mode == "tie":
    k = round(pct * m / 100)
    for r in range(n):
        cells = ["#"] * k + ["."] * (m - k)
        rng.shuffle(cells)
        rows.append(cells)
else:
    for r in range(n):
        rows.append(["#" if rng.randrange(100) < pct else "." for _ in range(m)])
    if mode == "lastbest":
        top = max(row.count("#") for row in rows[:-1]) if n > 1 else 0
        want = min(m, top + 1)
        last = ["#"] * want + ["."] * (m - want)
        rng.shuffle(last)
        rows[-1] = last
lines = [f"{n} {m}"] + ["".join(row) for row in rows]
sys.stdout.write("\n".join(lines) + "\n")
