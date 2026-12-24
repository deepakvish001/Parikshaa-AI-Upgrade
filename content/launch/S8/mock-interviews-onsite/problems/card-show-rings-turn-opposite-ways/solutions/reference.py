import sys


def turn_cards(grid, k):
    # Update grid (a list of rows) after k whistles and return it.
    n, m = len(grid), len(grid[0])
    for d in range(min(n, m) // 2):
        cells = [(d, c) for c in range(d, m - d)]
        cells += [(r, m - 1 - d) for r in range(d + 1, n - d)]
        cells += [(n - 1 - d, c) for c in range(m - 2 - d, d - 1, -1)]
        cells += [(r, d) for r in range(n - 2 - d, d, -1)]
        size = len(cells)
        vals = [grid[r][c] for r, c in cells]
        shift = k % size if d % 2 == 0 else -k % size
        for i in range(size):
            r, c = cells[(i + shift) % size]
            grid[r][c] = vals[i]  # viz: move
    return grid


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    grid = [data[3 + r * m:3 + (r + 1) * m] for r in range(n)]
    for row in turn_cards(grid, k):
        print(*row)


main()
