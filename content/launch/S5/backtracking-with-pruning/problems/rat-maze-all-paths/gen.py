# Args: seed n p [mode]. Prints one maze: n rows of '1' (open) and '0' (wall).
# Modes: random (default): each cell is open with probability p percent, the two corners open;
#        room: a corridor down the left column and along the bottom row, and a dead-end room
#              of open cells (with walls at random, p percent open) that only joins the corridor
#              next to the start, so every walk into the room fails;
#        startwall: random, but the start cell is a wall (the answer is 0);
#        endwall: random, but the end cell is a wall (the answer is 0);
#        snake: one winding corridor, so there is exactly one path; p is ignored.
#        loop: random, but the 3 x 3 blocks at the start and at the food are fully open, so a search
#              that leaves the start unmarked, or marks too little, walks round a loop and prints more;
# Every maze is checked: at most 20000 paths, the output below 880 KB, and the search makes
# at most 2 * 10^6 calls. A maze that fails the check is drawn again.
import random
import sys

sys.setrecursionlimit(10000)
args = sys.stdin.readline().split()
seed, n, p = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
MOVES = [(1, 0, 'D'), (0, -1, 'L'), (0, 1, 'R'), (-1, 0, 'U')]


class TooBig(Exception):
    pass


def check(g):
    vis = [[False] * n for _ in range(n)]
    st = {"paths": 0, "chars": 0, "calls": 0}

    def go(r, c, depth):
        st["calls"] += 1
        if st["calls"] > 2000000:
            raise TooBig
        if r == n - 1 and c == n - 1:
            st["paths"] += 1
            st["chars"] += depth + 1
            if st["paths"] > 20000 or st["chars"] > 880000:
                raise TooBig
            return
        for dr, dc, _ in MOVES:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and g[nr][nc] == '1' and not vis[nr][nc]:
                vis[nr][nc] = True
                go(nr, nc, depth + 1)
                vis[nr][nc] = False

    if g[0][0] == '1':
        vis[0][0] = True
        try:
            go(0, 0, 0)
        except TooBig:
            return False
    return True


def make():
    if mode == "snake":
        g = [['0'] * n for _ in range(n)]
        for r in range(0, n, 2):
            for c in range(n):
                g[r][c] = '1'
            if r + 1 < n:
                g[r + 1][n - 1 if (r // 2) % 2 == 0 else 0] = '1'
        if g[n - 1][n - 1] != '1':
            for c in range(n):
                g[n - 1][c] = '1'
        return g
    g = [['1' if rng.randrange(100) < p else '0' for _ in range(n)] for _ in range(n)]
    g[0][0] = g[n - 1][n - 1] = '1'
    if mode == "room":
        for r in range(n):
            g[r][0] = '1'
        for c in range(n):
            g[n - 1][c] = '1'
        for r in range(1, n - 1):
            g[r][1] = '0'
        for c in range(2, n):
            g[n - 2][c] = '0'
        g[0][1] = '1'
        g[0][2] = '1'
    if mode == "loop":
        for r in range(3):
            for c in range(3):
                g[r][c] = g[n - 1 - r][n - 1 - c] = '1'
    if mode == "startwall":
        g[0][0] = '0'
    if mode == "endwall":
        g[n - 1][n - 1] = '0'
    return g


while True:
    g = make()
    if check(g):
        break
print(n)
for row in g:
    print("".join(row))
