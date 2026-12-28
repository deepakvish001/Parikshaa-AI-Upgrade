import sys


def read_grid(rows, count):
    return [[int(v) for v in next(rows).split()] for _ in range(count)]


def show(grid):
    for row in grid:
        print(" ".join("%.6f" % v for v in row))


def main():
    rows = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(rows))):
        C, H, W = map(int, next(rows).split())
        kh, kw, sh, sw, ph, pw = map(int, next(rows).split())
        ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
        x = read_grid(rows, C * H)
        g = read_grid(rows, C * ho)
        out = [[0.0] * wo for _ in range(C * ho)]
        dx = [[0.0] * W for _ in range(C * H)]
        for c in range(C):
            for i in range(ho):
                for j in range(wo):
                    top, left = i * sh - ph, j * sw - pw
                    real = [(r, q) for r in range(top, top + kh) for q in range(left, left + kw) if 0 <= r < H and 0 <= q < W]
                    out[c * ho + i][j] = sum(x[c * H + r][q] for r, q in real) / len(real)
                    for r, q in real:
                        dx[c * H + r][q] += g[c * ho + i][j] / len(real)
        show(out)
        show(dx)


main()
