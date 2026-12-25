import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = [[int(ch) for ch in row] for row in data[2:2 + r]]
    if r == 1:
        g = [[v] for v in g[0]]
        r, c = c, 1
    presses = 0
    for y in range(1, r):
        for x in range(c):
            if g[y - 1][x]:
                presses += 1
                for a, b in ((y, x), (y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= a < r and 0 <= b < c:
                        g[a][b] ^= 1
    print(-1 if any(any(row) for row in g) else presses)


main()
