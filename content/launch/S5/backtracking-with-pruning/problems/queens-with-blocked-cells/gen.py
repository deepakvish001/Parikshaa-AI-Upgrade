# Args: seed n p [mode]. Prints one board: n rows of '.' (free) and '#' (blocked).
# Modes: random (default): each cell is blocked with probability p percent;
#        empty: no blocked cell (p is ignored);
#        rowfull: random, then one random row is fully blocked (the answer is 0);
#        between: random, plus p cells blocked only in the middle rows, so many blocked cells sit
#                 between two queens of a placement (a solution that lets blocks stop attacks over-counts);
#        diag: the cells of the main diagonal are blocked, the rest random with p percent;
#        half: only cells in the right half of the board may be blocked (each with p percent), so a
#                 count that doubles the first row's left half by mirror symmetry is wrong;
#        edges: only cells on the border may be blocked (each with p percent).
import random
import sys

args = sys.stdin.readline().split()
seed, n, p = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

g = [['.'] * n for _ in range(n)]
if mode != "empty":
    for r in range(n):
        for c in range(n):
            border = r in (0, n - 1) or c in (0, n - 1)
            if mode == "edges" and not border:
                continue
            if mode == "between":
                continue
            if mode == "half" and c < (n + 1) // 2:
                continue
            if rng.randrange(100) < p:
                g[r][c] = '#'
if mode == "between":
    for _ in range(p):
        r = rng.randrange(1, max(2, n - 1))
        c = rng.randrange(n)
        if r < n:
            g[r][c] = '#'
if mode == "diag":
    for i in range(n):
        g[i][i] = '#'
if mode == "rowfull":
    r = rng.randrange(n)
    g[r] = ['#'] * n
print(n)
for row in g:
    print("".join(row))
