import sys


def solve(n, t):
    # TODO: t[0..n-1] are the fruit types of the trees. Return the most trees in a row that use
    # at most 2 different types.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(solve(n, t)) + "\n")


main()
