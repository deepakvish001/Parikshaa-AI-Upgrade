import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, scale):
        nonlocal at
        at += count
        return [round(float(v) * scale) for v in data[at - count:at]]

    for _ in range(int(data[0])):
        C, H, W, n = take(4, 1)
        widths = take(n, 1)
        maps = [[take(W, 1) for _ in range(H)] for _ in range(C)]
        small, reach, first = 0, {0}, C
        for layer, O in enumerate(widths, 1):
            I = len(maps)
            K = [take(9 * I, 10) for _ in range(O)]
            bias = take(O, 10 ** layer)
            small += sum(len(row) for row in K)
            reach = {p + d for p in reach for d in (-1, 0, 1)}
            new = []
            for o in range(O):
                table = []
                for r in range(H):
                    row = []
                    for c in range(W):
                        total = bias[o]
                        for m in range(I):
                            for a in range(3):
                                for b in range(3):
                                    y, x = r + a - 1, c + b - 1
                                    if 0 <= y < H and 0 <= x < W:
                                        total += K[o][9 * m + 3 * a + b] * maps[m][y][x]
                        row.append(max(total, 0))
                    table.append(row)
                new.append(table)
            maps = new
        view = len(reach)
        print(len(maps), H // 2, W // 2)
        for table in maps:
            for r in range(0, H - 1, 2):
                print(" ".join("%.4f" % (max(table[r][c], table[r][c + 1], table[r + 1][c], table[r + 1][c + 1]) / 10 ** n) for c in range(0, W - 1, 2)))
        print(view, small, first * len(maps) * view * view)


main()
