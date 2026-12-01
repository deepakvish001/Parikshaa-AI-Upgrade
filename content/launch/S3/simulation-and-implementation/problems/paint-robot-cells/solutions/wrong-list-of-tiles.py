import sys

# Bug: keeps the painted tiles in a plain list and asks "is this tile in the
# list?" on every move. Each question walks the whole list, so a long snake walk
# over 250000 new tiles costs about 3*10^10 steps: far too slow.
def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    r, c = int(data[2]) - 1, int(data[3]) - 1
    grid = [data[4 + i].decode() for i in range(n)]
    cmds = data[4 + n].decode()
    d = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    tiles = [(r, c)]
    for ch in cmds:
        nr, nc = r + d[ch][0], c + d[ch][1]
        if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] == ".":
            r, c = nr, nc
            if (r, c) not in tiles:
                tiles.append((r, c))
    sys.stdout.write(f"{len(tiles)}\n{r + 1} {c + 1}\n")


main()
