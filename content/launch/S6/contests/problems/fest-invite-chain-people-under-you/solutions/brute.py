import sys


def height(v, n, side):
    h = 0
    while v <= n:
        v = 2 * v + side
        h += 1
    return h


def size(v, n):
    if v > n:
        return 0
    left = height(v, n, 0)
    if left == height(v, n, 1):
        return 2 ** left - 1
    return 1 + size(2 * v, n) + size(2 * v + 1, n)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    for x in data[2:2 + q]:
        print(size(int(x), n))


main()
