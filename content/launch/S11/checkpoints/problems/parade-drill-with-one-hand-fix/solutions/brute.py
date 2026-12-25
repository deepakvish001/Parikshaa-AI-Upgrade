import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + 2 * n]
    good = []
    for i in range(n):
        for mark in range(m):
            row = a[:]
            row[i] = mark
            for j in range(n - 2):
                times = (b[j] - row[j]) % m
                row[j] = (row[j] + times) % m
                row[j + 1] = (row[j + 1] - 2 * times) % m
                row[j + 2] = (row[j + 2] + times) % m
            if row == b:
                good.append(i + 1)
                break
    print(len(good), good[0] if good else 0)


main()
