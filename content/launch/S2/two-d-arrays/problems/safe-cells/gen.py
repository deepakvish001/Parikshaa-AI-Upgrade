# Args: seed n m percent [mode]. Prints one test.
# Modes: random (default: each cell is a mine with the given percent chance),
#        check (a chessboard: mine when r + c is odd), grid (mine when r and c are both even).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, percent = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
rows = []
for r in range(n):
    if mode == "check":
        row = "".join("*" if (r + c) % 2 == 1 else "." for c in range(m))
    elif mode == "grid":
        row = "".join("*" if r % 2 == 0 and c % 2 == 0 else "." for c in range(m))
    else:
        row = "".join("*" if rng.randrange(100) < percent else "." for _ in range(m))
    rows.append(row)
sys.stdout.write(f"{n} {m}\n" + "\n".join(rows) + "\n")
