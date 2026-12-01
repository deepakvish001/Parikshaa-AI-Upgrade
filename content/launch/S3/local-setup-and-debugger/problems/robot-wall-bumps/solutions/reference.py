import sys

out = []
MOVES = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = [list(data[2 + i]) for i in range(rows)]
    cmds = data[3 + rows]
    r = c = 0
    for i in range(rows):
        j = data[2 + i].find("S")
        if j >= 0:
            r, c = i, j
    bumps = 0
    for ch in cmds:
        dr, dc = MOVES[ch]
        nr, nc = r + dr, c + dc
        # The edge test comes FIRST: grid[nr][nc] is read only for a cell inside the grid.
        if nr < 0 or nr >= rows or nc < 0 or nc >= cols or grid[nr][nc] == "#":
            bumps += 1                                                         # viz: bump
        else:
            r, c = nr, nc                                                      # viz: move
    out.append(f"{r + 1} {c + 1} {bumps}")                                     # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()
