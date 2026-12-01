# Args: seed n m k mode. Prints one input: "n m k", n floor rows of m lowercase letters,
# then k stencil rows of k characters (lowercase letters or '?').
# Modes:
#   small   - n, m from 1 to 7, k from 1 to min(n, m, 4), 2 or 3 colours (the brute checks these)
#   same    - the whole floor is 1 colour and the stencil fits everywhere: the most work
#   copy    - the stencil is copied from a random place of a 2-colour floor, then '?' sprinkled
#   period  - a floor that repeats every 2 or 3 cells, so fits come in a regular net
#   corner  - the stencil fits only near the bottom-right corner (last row and column)
#   lastrow - the stencil's last row fits often but its first row rarely
#   random  - random floor and stencil over 2 colours
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def floor(colours):
    return [[rng.choice(colours) for _ in range(m)] for _ in range(n)]


def copy_from(g, top, left, p_q):
    return [["?" if rng.random() < p_q else g[top + i][left + j] for j in range(k)] for i in range(k)]


if mode == "small":
    n, m = rng.randint(1, 7), rng.randint(1, 7)
    k = rng.randint(1, min(n, m, 4))
    cols = "ab" if rng.random() < 0.6 else "abc"
    g = floor(cols)
    if rng.random() < 0.6:
        pat = copy_from(g, rng.randint(0, n - k), rng.randint(0, m - k), rng.random() * 0.6)
    else:
        pat = [[rng.choice(cols + "?") for _ in range(k)] for _ in range(k)]
elif mode == "same":
    g = [["s"] * m for _ in range(n)]
    pat = [["s" if rng.random() < 0.9 else "?" for _ in range(k)] for _ in range(k)]
elif mode == "copy":
    g = floor("ab")
    pat = copy_from(g, rng.randint(0, n - k), rng.randint(0, m - k), 0.7)
elif mode == "period":
    p = rng.choice([2, 3])
    g = [["abc"[(r + c) % p] for c in range(m)] for r in range(n)]
    pat = copy_from(g, rng.randint(0, n - k), rng.randint(0, m - k), 0.3)
elif mode == "corner":
    g = [["a"] * m for _ in range(n)]
    for r in range(n - 2, n):
        for c in range(m - 2, m):
            g[r][c] = "z"
    pat = [["?"] * k for _ in range(k)]
    pat[k - 1][k - 1] = "z"
elif mode == "lastrow":
    g = floor("ab")
    for c in range(m):
        g[n - 1][c] = "b"
    pat = [["?"] * k for _ in range(k)]
    for j in range(k):
        pat[k - 1][j] = "b"
    pat[0][0] = "c"
    g[0][0] = "c"
else:
    g = floor("ab")
    pat = [[rng.choice("ab??") for _ in range(k)] for _ in range(k)]
print(n, m, k)
print("\n".join("".join(row) for row in g))
print("\n".join("".join(row) for row in pat))
