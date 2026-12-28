import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, h, w, a, b, edge = [int(x) for x in data[at:at + 7]]
        steps = data[at + 7]
        at += 8
        mask = [[int(x) for x in row] for row in data[at:at + H]]
        at += H
        cells = [(i, j) for i in range(h) for j in range(w) if data[at + i][j] == "1"]
        at += h
        for letter in steps:
            def old(r, c):
                return mask[r][c] if 0 <= r < H and 0 <= c < W else edge

            new = [[0] * W for _ in range(H)]
            if letter == "E":
                for r in range(H):
                    for c in range(W):
                        if all(old(r + i - a, c + j - b) == 1 for i, j in cells):
                            new[r][c] = 1
            else:
                for r in range(-h, H + h):
                    for c in range(-w, W + w):
                        if old(r, c) == 1:
                            for i, j in cells:
                                y, x = r + i - a, c + j - b
                                if 0 <= y < H and 0 <= x < W:
                                    new[y][x] = 1
            mask = new
        for row in mask:
            print("".join(map(str, row)))


main()
