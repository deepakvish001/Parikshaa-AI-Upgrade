# Args: seed n hi [mode]. Prints one test: an n x n grid of numbers from 0 to hi.
# Modes: random (default), sym (equal to its transpose), onebad (sym, then one pair i < j made different),
#        firstok (sym, then one pair with 1 <= i < j made different, so row 0 still equals column 0),
#        lastbad (sym, then the last pair (n - 2, n - 1) made different),
#        lr (every row reads the same from the right, but the grid is not equal to its transpose).
import random
import sys

args = sys.stdin.readline().split()
seed, n, hi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def sym_grid():
    g = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i, n):
            g[i][j] = g[j][i] = rng.randint(0, hi)
    return g


def is_sym(g):
    return all(g[i][j] == g[j][i] for i in range(n) for j in range(n))


def break_pair(g, i, j):
    v = rng.randint(0, hi)
    while v == g[j][i]:
        v = rng.randint(0, hi)
    g[i][j] = v


if mode == "sym":
    g = sym_grid()
elif mode == "onebad" and n >= 2:
    g = sym_grid()
    i = rng.randint(0, n - 2)
    break_pair(g, i, rng.randint(i + 1, n - 1))
elif mode == "firstok" and n >= 3:
    g = sym_grid()
    i = rng.randint(1, n - 2)
    break_pair(g, i, rng.randint(i + 1, n - 1))
elif mode == "lastbad" and n >= 2:
    g = sym_grid()
    break_pair(g, n - 2, n - 1)
elif mode == "lr":
    while True:
        g = [[0] * n for _ in range(n)]
        for i in range(n):
            for j in range((n + 1) // 2):
                g[i][j] = g[i][n - 1 - j] = rng.randint(0, hi)
        if n == 1 or not is_sym(g):
            break
else:
    g = [[rng.randint(0, hi) for _ in range(n)] for _ in range(n)]
sys.stdout.write(f"{n}\n" + "\n".join(" ".join(map(str, row)) for row in g) + "\n")
