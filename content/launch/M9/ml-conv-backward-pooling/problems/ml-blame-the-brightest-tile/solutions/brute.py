import sys


def read_grid(rows, count):
    return [[int(v) for v in next(rows).split()] for _ in range(count)]


def show(grid):
    for row in grid:
        print(" ".join("%.3f" % v for v in row))


def main():
    rows = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(rows))):
        C, H, W, k, s = map(int, next(rows).split())
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = read_grid(rows, C * H)
        g = read_grid(rows, C * ho)
        out = [[0] * wo for _ in range(C * ho)]
        dx = [[0] * W for _ in range(C * H)]
        for c in range(C):
            for i in range(ho):
                for j in range(wo):
                    win = None
                    for r in range(i * s, i * s + k):
                        for q in range(j * s, j * s + k):
                            if win is None or x[c * H + r][q] > win[0]:
                                win = (x[c * H + r][q], r, q)
                    out[c * ho + i][j] = win[0]
                    dx[c * H + win[1]][win[2]] += g[c * ho + i][j]
        show(out)
        show(dx)


main()
