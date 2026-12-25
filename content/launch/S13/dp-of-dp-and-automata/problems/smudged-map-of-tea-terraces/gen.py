import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, kind = A[1], A[2], A[3]
if kind == "upto":
    m, n = rng.randint(1, m), rng.randint(1, n)
if kind == "all":
    g = [["?"] * n for _ in range(m)]
elif kind == "ends":
    g = [["?"] * n for _ in range(m)]
    g[0][0] = g[m - 1][0] = "."
elif kind == "rows":
    # open rows 1, 3, 5 with walls between them that are mostly closed
    g = [["." if r % 2 == 0 else "#"] * n for r in range(m)]
    for r in range(1, m, 2):
        for c in rng.sample(range(n), max(1, n // 3)):
            g[r][c] = "?"
        if m > 1:
            g[r][n - 1] = rng.choice("?.")
elif kind == "comb":
    # full columns joined at the top and at the bottom in turn
    g = [["." if c % 2 == 0 else "#" for c in range(n)] for _ in range(m)]
    for c in range(1, n, 2):
        g[0 if c % 4 == 1 else m - 1][c] = "."
    for _ in range(max(1, m * n // 4)):
        g[rng.randrange(m)][rng.randrange(n)] = "?"
elif kind == "zig":
    # a wall row that is open only far to the right, and a crooked lane below it
    g = [["."] * n for _ in range(m)]
    if m > 1:
        for c in range(n - 1):
            g[1][c] = "?" if rng.random() < 0.15 else "#"
    if m > 3:
        for c in range(1, n - 1):
            g[2 if c % 4 == 1 else 3 if c % 4 == 3 else 4 % m][c] = rng.choice("##?")
    g[m - 1][0] = "."
else:
    odds = rng.choice([".......###???", "....######???", ".........#???"])
    g = [[rng.choice(odds) for _ in range(n)] for _ in range(m)]
    g[0][0] = rng.choice("..?")
    g[m - 1][0] = rng.choice("..?")
if kind != "all" and len(A) > 4:
    spots = [(r, c) for r in range(m) for c in range(n) if g[r][c] == "?"]
    rng.shuffle(spots)
    for r, c in spots[A[4]:]:
        g[r][c] = rng.choice(".#") if r * c else "."
print(m, n)
for row in g:
    print("".join(row))
