import sys

sys.setrecursionlimit(10000)

n = 0
grid = []
queen_col = []


def attacked(row, col):
    # Walk up the column and both diagonals from (row, col).
    # Bug: a '#' is treated like a wall that stops the attack, but in this problem it does not.
    for dc in (-1, 0, 1):
        r, c = row - 1, col + dc
        while r >= 0 and 0 <= c < n:
            if grid[r][c] == '#':
                break
            if queen_col[r] == c:
                return True
            r -= 1
            c += dc
    return False


def count_placements(row):
    if row == n:
        return 1
    total = 0
    for col in range(n):
        if grid[row][col] == '#' or attacked(row, col):
            continue
        queen_col[row] = col
        total += count_placements(row + 1)
        queen_col[row] = -1
    return total


def main():
    global n, grid, queen_col
    data = sys.stdin.read().split()
    n = int(data[0])
    grid = data[1:1 + n]
    queen_col = [-1] * n
    print(count_placements(0))


main()
