import sys


def solve(a, b):
    # TODO: a and b are sorted lists of ints (either may be empty).
    # Return all their numbers in 1 sorted list. Walk both with 2 indexes.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    b = [int(t) for t in data[2 + n:2 + n + m]]
    merged = solve(a, b)
    sys.stdout.write(" ".join(map(str, merged)) + "\n")


main()
