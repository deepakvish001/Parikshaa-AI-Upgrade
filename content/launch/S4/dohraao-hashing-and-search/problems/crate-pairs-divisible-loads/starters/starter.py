import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    pairs = 0
    # TODO: the largest number of pairs whose total load is a multiple of k
    print(pairs)


main()
