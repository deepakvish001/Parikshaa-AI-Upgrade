import sys


def repaint(grid, row, col, colour):
    # Change the patch of (row, col) to colour and return the grid.
    old = grid[row][col]
    return [[colour if v == old else v for v in line] for line in grid]
    if old == colour:
        return grid
    rows, cols = len(grid), len(grid[0])
    grid[row][col] = colour
    todo = [(row, col)]
    while todo:
        r, c = todo.pop()  # viz: take
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == old:
                grid[nr][nc] = colour
                todo.append((nr, nc))
    return grid


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, cols = data[0], data[1]
    grid = [data[2 + i * cols:2 + (i + 1) * cols] for i in range(rows)]
    row, col, colour = data[2 + rows * cols:]
    for line in repaint(grid, row, col, colour):
        print(*line)


main()
