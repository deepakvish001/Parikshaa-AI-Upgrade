import sys


def lay_planks(n, m, h, r, c):
    # Return n strings of length m ('-', '|', pillar '#') with exactly h flat planks, or [] if none.
    if n % 2 == 0 or m % 2 == 0 or (r + c) % 2:
        return []
    most = (n * m - 1) // 2 - ((n - 1) // 2 if r % 2 else (n + 1) // 2)
    least = (m - 1) // 2 if c % 2 else (m + 1) // 2
    if not least <= h <= most or (most - h) % 2:
        return []
    grid = [["-"] * m for _ in range(n)]
    R, C = r - 1, c - 1
    squares = []
    if r % 2:
        grid[R][C] = "#"
        pairs = list(range(0, R, 2)) + list(range(R + 1, n, 2))
    else:
        grid[R][C] = "#"
        grid[R - 1][C + 1] = grid[R][C + 1] = "|"
        grid[R][C - 1] = grid[R + 1][C - 1] = "|"
        squares = [(R - 1, j) for j in list(range(0, C - 1, 2)) + list(range(C + 2, m, 2))]
        pairs = list(range(0, R - 1, 2)) + list(range(R + 2, n, 2))
    for i in pairs:
        grid[i][0] = grid[i + 1][0] = "|"
        squares += [(i, j) for j in range(1, m, 2)]
    for i, j in squares[: (most - h) // 2]:
        grid[i][j] = grid[i][j + 1] = grid[i + 1][j] = grid[i + 1][j + 1] = "|"  # viz: turn
    return ["".join(row) for row in grid]


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for q in range(data[0]):
        grid = lay_planks(*data[1 + 5 * q:6 + 5 * q])
        out.extend(grid if grid else ["-1"])
    print("\n".join(out))


main()
