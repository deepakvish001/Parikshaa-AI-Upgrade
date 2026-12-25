import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    row = data[2:2 + n]
    for t in range(q):
        i, x, j, y = data[2 + n + 4 * t:6 + n + 4 * t]
        p, r = i - 1, j - 1
        row[p:r + y] = row[r:r + y] + row[p + x:r] + row[p:p + x]
    print(*row)


main()
