# Args: seed n m k mode. Prints one test: "n m", the start "r c", n rows of '.'/'#',
# and 1 command string of length k.
# Modes:
#   small  - about 1 tile in 4 has a pot; random commands (the brute checks these)
#   open   - no pots at all; random commands
#   walls  - about 45% pots; random commands, so the robot is often stuck
#   edge   - no pots; the robot starts near the bottom-right corner and the
#            commands push mostly down and right, into the edges
#   snake  - no pots; the robot starts top-left and sweeps the courtyard row by row,
#            so almost every tile is new (k is ignored, the walk sets the length)
#   pace   - no pots; the robot walks back and forth along 1 short line, so it
#            makes many moves but paints only a few tiles
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "small"
rng = random.Random(seed)
dens = {"small": 0.25, "walls": 0.45}.get(mode, 0.0)
grid = [["#" if rng.random() < dens else "." for _ in range(m)] for _ in range(n)]
if mode == "snake":
    r, c = 0, 0
    cmds = []
    for i in range(n):
        cmds.append(("R" if i % 2 == 0 else "L") * (m - 1))
        if i < n - 1:
            cmds.append("D")
    cmds = "".join(cmds) or "U"
    cmds = cmds[:500000]
elif mode == "edge":
    r, c = rng.randint(max(0, n - 3), n - 1), rng.randint(max(0, m - 3), m - 1)
    cmds = "".join(rng.choice("DDDRRRUL") for _ in range(k))
elif mode == "pace":
    r, c = rng.randint(0, n - 1), rng.randint(0, m - 1)
    w = rng.randint(1, 5)
    cmds = ("R" * w + "L" * w) * (k // (2 * w)) or "R"
else:
    r, c = rng.randint(0, n - 1), rng.randint(0, m - 1)
    cmds = "".join(rng.choice("UDLR") for _ in range(k))
grid[r][c] = "."
print(n, m)
print(r + 1, c + 1)
print("\n".join("".join(row) for row in grid))
print(cmds)
