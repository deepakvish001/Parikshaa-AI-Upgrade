import sys

# Bug: checks the pot before the edge. grid[nr][nc] is read while (nr, nc) may be
# outside the courtyard. A step off the bottom or the right edge raises IndexError
# (a crash), and a step off the top or the left edge quietly reads the LAST row
# or column, because Python lets -1 mean "the last one".
def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    r, c = int(data[2]) - 1, int(data[3]) - 1
    grid = [data[4 + i].decode() for i in range(n)]
    cmds = data[4 + n].decode()
    d = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    painted = bytearray(n * m)
    painted[r * m + c] = 1
    count = 1
    for ch in cmds:
        nr, nc = r + d[ch][0], c + d[ch][1]
        if grid[nr][nc] == "." and 0 <= nr < n and 0 <= nc < m:
            r, c = nr, nc
            if not painted[r * m + c]:
                painted[r * m + c] = 1
                count += 1
    sys.stdout.write(f"{count}\n{r + 1} {c + 1}\n")


main()
