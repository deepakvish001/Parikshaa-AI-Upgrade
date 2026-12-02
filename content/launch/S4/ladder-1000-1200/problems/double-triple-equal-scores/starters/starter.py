import sys


def solve(n, x):
    # TODO: x is the list of the n scores. Return the fewest boosters that make all scores
    # equal, or -1 if that is impossible.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:1 + n]]
    sys.stdout.write(str(solve(n, x)) + "\n")


main()
