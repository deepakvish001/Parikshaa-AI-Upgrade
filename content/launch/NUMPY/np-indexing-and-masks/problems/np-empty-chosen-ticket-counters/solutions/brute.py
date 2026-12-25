import sys


def main():
    import sys
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        h, w, p, q = (next(data) for _ in range(4))
        grid = [[next(data) for _ in range(w)] for _ in range(h)]
        rows = [next(data) for _ in range(p)]
        cols = [next(data) for _ in range(q)]
        taken = []
        for r in rows:
            for c in cols:
                taken.append(grid[r][c])
                grid[r][c] = 0
        print(*taken)
        for row in grid:
            print(*row)


main()
