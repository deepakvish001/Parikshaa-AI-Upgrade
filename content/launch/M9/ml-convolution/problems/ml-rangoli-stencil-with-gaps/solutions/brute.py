import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        H, W, kh, kw, sh, sw, ph, pw, dh, dw, fill = data[at:at + 11]
        at += 11
        grid = [data[at + r * W:at + (r + 1) * W] for r in range(H)]
        at += H * W
        K = [data[at + r * kw:at + (r + 1) * kw] for r in range(kh)]
        at += kh * kw
        table = []
        top = -ph
        while top + (kh - 1) * dh < H + ph:
            row = []
            left = -pw
            while left + (kw - 1) * dw < W + pw:
                total = 0
                for i in range(kh):
                    for j in range(kw):
                        y, x = top + i * dh, left + j * dw
                        inside = 0 <= y < H and 0 <= x < W
                        total += K[i][j] * (grid[y][x] if inside else fill)
                row.append(total)
                left += sw
            table.append(row)
            top += sh
        print(len(table), len(table[0]))
        for row in table:
            print(*row)


main()
