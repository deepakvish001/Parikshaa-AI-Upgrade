# Args: seed rows cols m mode. Prints one test: a rows x cols grid of . and # with 1 S, then m
# commands. Commands come in runs of the same letter, often long enough to cross the grid, so
# a robot that is not boxed in by walls keeps pushing against the edge (the missing edge
# test shows).
# Modes:
#   open   - about 10% walls
#   maze   - about 30% walls
#   frame  - no walls at all: every bump is against the edge
#   walled - the start cell is boxed in by walls on all 4 sides (every command is a bump)
#   short  - single commands at random, no runs
import random
import sys

args = sys.stdin.readline().split()
seed, rows, cols, m = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "open"
rng = random.Random(seed)
p = {"open": 0.1, "maze": 0.3, "frame": 0.0, "walled": 0.2, "short": 0.15}[mode]
grid = [["#" if rng.random() < p else "." for _ in range(cols)] for _ in range(rows)]
sr, sc = rng.randrange(rows), rng.randrange(cols)
grid[sr][sc] = "S"
if mode == "walled":
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        if 0 <= sr + dr < rows and 0 <= sc + dc < cols:
            grid[sr + dr][sc + dc] = "#"
cmds = []
longest = max(rows, cols) + 2
while len(cmds) < m:
    ch = rng.choice("UDLR")
    run = 1 if mode == "short" else rng.randint(1, min(longest, 50) if rng.random() < 0.7 else longest)
    cmds.extend(ch * run)
cmds = cmds[:m]
lines = [f"{rows} {cols}"] + ["".join(row) for row in grid] + [str(m), "".join(cmds)]
print("\n".join(lines))
