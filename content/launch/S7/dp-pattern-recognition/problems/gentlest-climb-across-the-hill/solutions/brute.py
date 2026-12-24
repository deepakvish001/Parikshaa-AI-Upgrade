import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    h = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]

    def go(i, j):
        if i == r - 1 and j == c - 1:
            return 0
        ways = []
        if i + 1 < r:
            ways.append(max(0, h[i + 1][j] - h[i][j]) + go(i + 1, j))
        if j + 1 < c:
            ways.append(max(0, h[i][j + 1] - h[i][j]) + go(i, j + 1))
        return min(ways)

    print(go(0, 0))


main()
