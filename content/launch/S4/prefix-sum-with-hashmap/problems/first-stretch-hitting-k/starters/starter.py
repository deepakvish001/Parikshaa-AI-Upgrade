import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]
    # TODO: find the stretch with total k that ends first (the shortest one for that end)
    # and print "l r", or -1 if there is none
    print(-1)


main()
