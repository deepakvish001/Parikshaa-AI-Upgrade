import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # a[0..n-1], the result of each day
    best = -1
    # TODO: find the length of the shortest block of days whose total is at least k
    print(best)


main()
