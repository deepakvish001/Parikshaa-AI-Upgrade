import sys


def solve(data):
    # TODO: data is every token of the input: n, then n integers.
    # Return them by absolute value, the negative one first on a tie.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    values = solve(data)
    sys.stdout.write(" ".join(map(str, values)) + "\n")


main()
