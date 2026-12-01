import sys

# Plainly correct: draw the banner as a grid of min(k, n) rows and n columns, character i in
# column i on its snake row, then read the grid row by row, left to right, skipping empty cells.
data = sys.stdin.read().split()
t = int(data[0])
for i in range(t):
    k, s = int(data[1 + 2 * i]), data[2 + 2 * i]
    n = len(s)
    h = min(k, n)
    grid = [[None] * n for _ in range(h)]
    r, down = 0, True
    for c, ch in enumerate(s):
        grid[r][c] = ch
        if h > 1:
            if down and r == h - 1:
                down = False
            elif not down and r == 0:
                down = True
            r += 1 if down else -1
    print("".join(ch for row in grid for ch in row if ch is not None))
