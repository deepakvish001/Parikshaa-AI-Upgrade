import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    best, row, col = 0, 0, 0
    for i in range(r):
        for j in range(c):
            if g[i][j] != ".":
                continue
            k = 1
            while (i - k >= 0 and i + k < r and j - k >= 0 and j + k < c
                   and g[i - k][j] == "." and g[i + k][j] == "."
                   and g[i][j - k] == "." and g[i][j + k] == "."):
                k += 1
            if 4 * k - 3 > best:
                best, row, col = 4 * k - 3, i + 1, j + 1
    print(best, row, col)


main()
