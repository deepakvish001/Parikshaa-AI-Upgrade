import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    pairs = 0
    # TODO: the largest number of disjoint pairs whose positions differ by at least d
    print(pairs)


main()
