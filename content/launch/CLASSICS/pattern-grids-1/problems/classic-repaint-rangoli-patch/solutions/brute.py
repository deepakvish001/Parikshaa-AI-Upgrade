import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, cols = data[0], data[1]
    grid = [data[2 + i * cols:2 + (i + 1) * cols] for i in range(rows)]
    row, col, colour = data[2 + rows * cols:]
    old = grid[row][col]
    marked = {(row, col)}
    changed = True
    while changed:
        changed = False
        for i in range(rows):
            for j in range(cols):
                if grid[i][j] != old or (i, j) in marked:
                    continue
                if (i - 1, j) in marked or (i + 1, j) in marked or (i, j - 1) in marked or (i, j + 1) in marked:
                    marked.add((i, j))
                    changed = True
    for i, j in marked:
        grid[i][j] = colour
    for line in grid:
        print(*line)


main()
