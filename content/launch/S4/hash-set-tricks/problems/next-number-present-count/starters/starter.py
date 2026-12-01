import sys


def solve(n, a):
    # TODO: a holds the n room numbers. Return how many students have at least one
    # student in room a[i] + 1.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(solve(n, a)) + "\n")


main()
