import sys


def main():
    h, w, k = map(int, sys.stdin.read().split())
    grid = [[-1] * w for _ in range(h)]

    def go(p):
        if p == h * w:
            return 1
        j, i = divmod(p, h)
        total = 0
        for d in range(k):
            if i and grid[i - 1][j] == d:
                continue
            if j and grid[i][j - 1] == d:
                continue
            if i and j and len({d, grid[i - 1][j], grid[i][j - 1], grid[i - 1][j - 1]}) > 3:
                continue
            grid[i][j] = d
            total += go(p + 1)
            grid[i][j] = -1
        return total

    print(go(0) % 1000000007)


main()
