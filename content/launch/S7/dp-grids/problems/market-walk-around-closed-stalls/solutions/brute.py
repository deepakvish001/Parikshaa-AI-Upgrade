import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    grid = data[2:]
    sys.setrecursionlimit(5000)

    def walk(r, c):
        if r >= n or c >= m or grid[r][c] == "#":
            return 0
        if r == n - 1 and c == m - 1:
            return 1
        return walk(r + 1, c) + walk(r, c + 1)

    print(walk(0, 0) % 1000000007)


main()
