import sys


def repaint(grid, row, col, colour):
    # Change the patch of (row, col) to colour and return the grid.
    old = grid[row][col]
    if old == colour:
        return grid
    rows, cols = len(grid), len(grid[0])
    grid[row][col] = colour
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        r, c = row + dr, col + dc
        while 0 <= r < rows and 0 <= c < cols and grid[r][c] == old:
            grid[r][c] = colour
            r, c = r + dr, c + dc
    todo = []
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
