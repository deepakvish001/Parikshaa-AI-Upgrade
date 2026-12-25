import sys


def main():
    import sys
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        h, w, k, need = (next(data) for _ in range(4))
        rows = [next(data) for _ in range(k)]
        cols = [next(data) for _ in range(k)]
        seeds = [next(data) for _ in range(k)]
        grid = [[0] * w for _ in range(h)]
        for r, c, s in zip(rows, cols, seeds):
            r = 0 if r < 0 else h - 1 if r >= h else r
            c = 0 if c < 0 else w - 1 if c >= w else c
            grid[r][c] += s
        for line in grid:
            print(*line)
        thin = [(i, j) for i in range(h) for j in range(w) if grid[i][j] < need]
        print(len(thin))
        for i, j in thin:
            print(i, j)


main()
