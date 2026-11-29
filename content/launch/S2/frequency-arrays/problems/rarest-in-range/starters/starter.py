import sys


def rarest_in_range(a, lo, hi):
    # Among the codes lo..hi that appear at least once in a, return the one with the
    # smallest count (the smaller code on a tie). Return -1 if none of them appears.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    sys.stdout.write(str(rarest_in_range(a, lo, hi)) + "\n")


main()
