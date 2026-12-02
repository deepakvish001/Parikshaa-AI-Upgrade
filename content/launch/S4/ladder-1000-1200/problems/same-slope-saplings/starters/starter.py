import sys


def solve(data):
    # read n and the n heights, then print how many pairs of saplings i < j
    # rise by exactly 1 cm per place: a[j] - a[i] == j - i.
    # TODO
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
