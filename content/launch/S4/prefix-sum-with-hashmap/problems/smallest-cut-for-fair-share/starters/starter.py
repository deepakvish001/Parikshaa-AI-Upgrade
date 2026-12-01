import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # a[0..n-1]: the earnings of days 1..n
    # TODO: the length of the shortest stretch to give away, 0 or -1
    print(0)


main()
