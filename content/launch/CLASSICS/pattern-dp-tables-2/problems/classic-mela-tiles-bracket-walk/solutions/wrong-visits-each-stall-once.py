import sys


def walk(grid, i, j, have, seen):
    if i >= len(grid) or j >= len(grid[0]) or (i, j) in seen:
        return False
    seen.add((i, j))
    have += 1 if grid[i][j] == "(" else -1
    if have < 0:
        return False
    if i == len(grid) - 1 and j == len(grid[0]) - 1:
        return have == 0
    return walk(grid, i + 1, j, have, seen) or walk(grid, i, j + 1, have, seen)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        grid = data[at + 2:at + 2 + m]
        at += 2 + m
        print("YES" if walk(grid, 0, 0, 0, set()) else "NO")


sys.setrecursionlimit(10000)
main()
