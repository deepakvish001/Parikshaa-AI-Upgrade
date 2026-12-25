# Args: seed t rows cols blocked [mode]. Prints one test with t boards.
# Modes: random (default): each board is rows x cols with `blocked` blocked squares at random places
#            and a random free start square;
#        open: no blocked square, a random start square (`blocked` is ignored);
#        corner: no blocked square, the start is a random corner (`blocked` is ignored);
#        pool: boards from POOL below, each turned or mirrored at random (rows, cols and blocked are
#            ignored). They are 5 x 6 boards with 2 blocked squares where the plain search makes
#            9 to 15 million calls but the dead-square search makes at most about 2.6 * 10^5.
#        found: like random, but a board is kept only if it has at least one tour (catches a search
#            that prunes too much, keeps marks from an earlier board, mixes up rows and columns, or
#            does not let the knight jump over puddles).
# Every board is checked: the search with the dead-square rule must make at most 3 * 10^5 calls
# (boards that need more are thrown away and drawn again).
import random
import sys

args = sys.stdin.readline().split()
seed, t, rows, cols, blocked = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
MOVES = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]
CAP = 300000

POOL = [
    (2, 1, [".#....", "......", "......", ".....#", "......"]),
    (2, 1, ["..#...", "#.....", "......", "......", "......"]),
    (2, 1, ["....#.", "#.....", "......", "......", "......"]),
    (2, 1, [".#....", ".....#", "......", "......", "......"]),
    (0, 2, [".#....", "......", "......", ".#....", "......"]),
    (1, 1, [".#....", "......", "......", "......", "..#..."]),
    (2, 1, ["...#..", ".....#", "......", "......", "......"]),
    (1, 1, ["...#..", "......", "......", "....#.", "......"]),
    (2, 1, [".#....", "......", "......", "#.....", "......"]),
    (0, 0, ["..#...", "......", "......", ".#....", "......"]),
]


def calls_with_check(grid, sr, sc, found=None):
    """Calls the dead-square search makes, or CAP + 1 if it needs more."""
    R, C = len(grid), len(grid[0])
    cells = [(r, c) for r in range(R) for c in range(C) if grid[r][c] == '.']
    idx = {p: i for i, p in enumerate(cells)}
    nb = [[idx[(r + a, c + b)] for a, b in MOVES if (r + a, c + b) in idx] for r, c in cells]
    n = len(cells)
    vis = [False] * n
    deg = [len(x) for x in nb]
    st = {"calls": 0, "dead": sum(1 for d in deg if d == 0)}

    def visit(u):
        vis[u] = True
        if deg[u] == 0:
            st["dead"] -= 1
        for w in nb[u]:
            deg[w] -= 1
            if deg[w] == 0 and not vis[w]:
                st["dead"] += 1

    def unvisit(u):
        for w in nb[u]:
            if deg[w] == 0 and not vis[w]:
                st["dead"] -= 1
            deg[w] += 1
        if deg[u] == 0:
            st["dead"] += 1
        vis[u] = False

    def go(u, left):
        st["calls"] += 1
        if st["calls"] > CAP:
            raise OverflowError
        if left == 0:
            if found is not None:
                found.append(1)
            return
        if left > 1 and st["dead"] > 0:
            return
        for v in nb[u]:
            if not vis[v]:
                visit(v)
                go(v, left - 1)
                unvisit(v)

    s = idx[(sr, sc)]
    visit(s)
    try:
        go(s, n - 1)
    except OverflowError:
        return CAP + 1
    return st["calls"]


def transform(grid, sr, sc, k):
    # k in 0..7: rotate by 90 degrees (k % 4) times, then mirror if k >= 4.
    for _ in range(k % 4):
        R = len(grid)
        grid = ["".join(grid[R - 1 - r][c] for r in range(R)) for c in range(len(grid[0]))]
        sr, sc = sc, R - 1 - sr
    if k >= 4:
        grid = [row[::-1] for row in grid]
        sc = len(grid[0]) - 1 - sc
    return grid, sr, sc


def one_board():
    while True:
        if mode == "pool":
            sr, sc, g = rng.choice(POOL)
            g, sr, sc = transform(list(g), sr, sc, rng.randrange(8))
        else:
            cells = [(r, c) for r in range(rows) for c in range(cols)]
            if mode in ("open", "corner"):
                keep = set(cells)
            else:
                keep = set(rng.sample(cells, rows * cols - blocked))
            g = ["".join('.' if (r, c) in keep else '#' for c in range(cols)) for r in range(rows)]
            if mode == "corner":
                sr, sc = rng.choice([(0, 0), (0, cols - 1), (rows - 1, 0), (rows - 1, cols - 1)])
            else:
                sr, sc = rng.choice(sorted(keep))
        tours = []
        if calls_with_check(g, sr, sc, tours) <= CAP and (mode != "found" or tours):
            return g, sr, sc


out = [str(t)]
for _ in range(t):
    g, sr, sc = one_board()
    out.append(f"{len(g)} {len(g[0])} {sr} {sc}")
    out.extend(g)
print("\n".join(out))
