import sys


def coldest_and_hottest(a):
    # Return two values (lo, hi): the smallest and the largest reading in a.
    # Find both in one walk.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = coldest_and_hottest(a)
    sys.stdout.write(f"{lo} {hi}\n")


main()
