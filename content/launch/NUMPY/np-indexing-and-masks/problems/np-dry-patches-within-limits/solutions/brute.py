import sys


def main():
    import sys
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        h, w, r1, r2, c1, c2, lo, hi = (next(data) for _ in range(8))
        grid = [[next(data) for _ in range(w)] for _ in range(h)]
        changed = 0
        for i in range(r1 - 1, r2):
            for j in range(c1 - 1, c2):
                v = grid[i][j]
                if v < lo:
                    grid[i][j] = lo
                    changed += 1
                elif v > hi:
                    grid[i][j] = hi
                    changed += 1
        print(changed)
        for row in grid:
            print(*row)


main()
