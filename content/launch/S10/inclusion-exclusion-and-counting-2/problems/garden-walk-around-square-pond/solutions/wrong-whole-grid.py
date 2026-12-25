import sys


def main():
    n, m, x1, y1, x2, y2 = map(int, sys.stdin.read().split())
    row = [0] * (m + 1)
    for x in range(n + 1):
        for y in range(m + 1):
            if x1 <= x <= x2 and y1 <= y <= y2:
                row[y] = 0
            elif x == 0 and y == 0:
                row[y] = 1
            elif y > 0:
                row[y] = (row[y] + row[y - 1]) % 1000000007
    print(row[m])


main()
