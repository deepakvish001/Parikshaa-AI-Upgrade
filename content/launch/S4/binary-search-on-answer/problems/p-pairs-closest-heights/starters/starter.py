import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    # TODO: the smallest possible largest altitude gap over p disjoint pairs
    print(-1)


main()
