# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), pal (about half the rows read the same both ways),
#        ends (rows whose two ends match but whose inside may not), allpal (every row reads the same both ways),
#        colpal (every column reads the same top to bottom, the rows are random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def mirror(row):
    for j in range(m // 2):
        row[m - 1 - j] = row[j]
    return row


g = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
if mode in ("pal", "allpal"):
    for r in range(n):
        if mode == "allpal" or rng.random() < 0.5:
            mirror(g[r])
elif mode == "ends":
    for r in range(n):
        mirror(g[r])
        if m >= 4 and hi > lo and rng.random() < 0.6:
            j = rng.randint(1, m // 2 - 1)
            while g[r][m - 1 - j] == g[r][j]:
                g[r][m - 1 - j] = rng.randint(lo, hi)
elif mode == "colpal":
    for r in range(n // 2):
        g[n - 1 - r] = list(g[r])
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
print("\n".join(lines))
