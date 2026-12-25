import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    hills = {(data[3 + 2 * i], data[4 + 2 * i]) for i in range(k)}
    column = [0] * (m + 1)
    for x in range(n + 1):
        for y in range(min(x, m) + 1):
            value = column[y]
            if y > 0:
                value += column[y - 1]
            if x == 0 and y == 0:
                value = 1
            if (x, y) in hills:
                value = 0
            column[y] = value % 1000000007
    print(column[m])


main()
