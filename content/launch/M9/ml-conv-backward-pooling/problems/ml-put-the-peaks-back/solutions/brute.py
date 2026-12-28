import sys


def read_grid(rows, count):
    return [[int(v) for v in next(rows).split()] for _ in range(count)]


def show(grid):
    for row in grid:
        print(" ".join("%.3f" % v for v in row))


def main():
    rows = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(rows))):
        C, H, W, k, s, H2, W2 = map(int, next(rows).split())
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = read_grid(rows, C * H)
        w = read_grid(rows, C * ho)
        gu = read_grid(rows, C * H2)
        u = [[0] * W2 for _ in range(C * H2)]
        dx = [[0] * W for _ in range(C * H)]
        dw = [[0] * wo for _ in range(C * ho)]
        writer = {}
        for c in range(C):
            for i in range(ho):
                for j in range(wo):
                    win = None
                    for r in range(i * s, i * s + k):
                        for q in range(j * s, j * s + k):
                            if win is None or x[c * H + r][q] > win[0]:
                                win = (x[c * H + r][q], r, q)
                    if win[1] < H2 and win[2] < W2:
                        u[c * H2 + win[1]][win[2]] = win[0] * w[c * ho + i][j]
                        writer[c, win[1], win[2]] = (i, j, win[0])
        for (c, r, q), (i, j, value) in writer.items():
            pull = gu[c * H2 + r][q]
            dw[c * ho + i][j] += pull * value
            dx[c * H + r][q] += pull * w[c * ho + i][j]
        show(u)
        show(dx)
        show(dw)


main()
