import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k, x, y = data[:4]
    for _ in range(k):
        for i in range(n):
            x = data[4 + 2 * i] * 2 - x
            y = data[5 + 2 * i] * 2 - y
    print(x, y)


main()
