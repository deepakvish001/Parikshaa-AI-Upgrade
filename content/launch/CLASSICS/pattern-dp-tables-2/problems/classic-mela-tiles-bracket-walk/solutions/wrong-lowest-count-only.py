import sys


def balanced_path(grid):
    # Return True if some right/down path is balanced.
    m, n = len(grid), len(grid[0])
    reach = [set() for _ in range(n)]
    for i in range(m):
        for j in range(n):
            before = reach[j] | (reach[j - 1] if j else set())
            if i == 0 and j == 0:
                before = {0}
            step = 1 if grid[i][j] == "(" else -1
            left = m - 1 - i + n - 1 - j
            reach[j] = {c + step for c in before if 0 <= c + step <= left}
            reach[j] = {min(reach[j])} if reach[j] else set()
    return 0 in reach[n - 1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        grid = data[at + 2:at + 2 + m]
        at += 2 + m
        print("YES" if balanced_path(grid) else "NO")


main()
