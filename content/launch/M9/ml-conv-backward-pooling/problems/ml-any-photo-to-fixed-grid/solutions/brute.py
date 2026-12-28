import sys


def read_grid(rows, count):
    return [[int(v) for v in next(rows).split()] for _ in range(count)]


def show(grid):
    for row in grid:
        print(" ".join("%.6f" % v for v in row))


def inside(i, parts, length):
    # pixel r is in part i when the stretches [r, r+1) and [i*length/parts, (i+1)*length/parts) meet
    return [r for r in range(length) if r * parts < (i + 1) * length and (r + 1) * parts > i * length]


def main():
    rows = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(rows))):
        C, H, W, a, b = map(int, next(rows).split())
        x = read_grid(rows, C * H)
        g = read_grid(rows, C * a)
        out = [[0.0] * b for _ in range(C * a)]
        dx = [[0.0] * W for _ in range(C * H)]
        down = [inside(i, a, H) for i in range(a)]
        right = [inside(j, b, W) for j in range(b)]
        for c in range(C):
            for i in range(a):
                for j in range(b):
                    size = len(down[i]) * len(right[j])
                    total = 0
                    for r in down[i]:
                        for q in right[j]:
                            total += x[c * H + r][q]
                            dx[c * H + r][q] += g[c * a + i][j] / size
                    out[c * a + i][j] = total / size
        show(out)
        show(dx)


main()
