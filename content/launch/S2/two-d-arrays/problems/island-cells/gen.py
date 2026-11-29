# Args: seed n m p [mode]. Prints one test: an n x m map of '#' (land) and '.' (water).
# Modes: random (default; each cell is land with p percent chance),
#        checker (land where r + c is even: every land cell is alone among 4 neighbours, none among 8),
#        full (every cell is land), dots (land only at cells with r % 2 == 0 and c % 2 == 0, then
#        p percent of the other cells become land too).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, p = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
rows = []
for r in range(n):
    row = []
    for c in range(m):
        if mode == "checker":
            land = (r + c) % 2 == 0
        elif mode == "full":
            land = True
        elif mode == "dots":
            land = (r % 2 == 0 and c % 2 == 0) or rng.randint(1, 100) <= p
        else:
            land = rng.randint(1, 100) <= p
        row.append("#" if land else ".")
    rows.append("".join(row))
sys.stdout.write(f"{n} {m}\n" + "\n".join(rows) + "\n")
