import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]
    best = 0
    # TODO: the length of the longest stretch whose total is a multiple of k
    print(best)


main()
