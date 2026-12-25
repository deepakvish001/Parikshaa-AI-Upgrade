import sys


def longest_climb(grid):
    # Return the largest number of plots in one walk.
    rows, cols = len(grid), len(grid[0])
    memo = [[0] * cols for _ in range(rows)]
    sys.setrecursionlimit(30000)

    def walk(x, y):
        if memo[x][y]:
            return memo[x][y]
        best = 1
        for p, q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= p < rows and 0 <= q < cols and grid[p][q] > grid[x][y]:
                best = max(best, 1 + walk(p, q))
        memo[x][y] = best  # viz: done
        return best

    return max(walk(x, y) for x in range(rows) for y in range(cols))


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    grid = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    print(longest_climb(grid))


main()
