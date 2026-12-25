import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    houses = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for i in range(q):
        X, Y, d = data[at + 3 * i:at + 3 * i + 3]
        print(sum(1 for x, y in houses if max(abs(x - X), abs(y - Y)) <= d))


main()
