import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # a[0..n-1]: tile 1 is a[0]
    # TODO: the fewest repaints that make some window of k tiles one colour
    best = 0
    print(best)


main()
