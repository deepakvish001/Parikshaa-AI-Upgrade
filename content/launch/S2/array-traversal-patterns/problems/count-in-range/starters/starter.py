import sys


def count_in_range(a, lo, hi):
    # Return how many entries x of a satisfy lo <= x <= hi.
    count = 0
    # TODO: your code here
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = int(data[1 + n]), int(data[2 + n])
    sys.stdout.write(str(count_in_range(a, lo, hi)) + "\n")


main()
