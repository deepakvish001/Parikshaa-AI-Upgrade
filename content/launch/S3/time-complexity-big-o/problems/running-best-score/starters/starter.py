import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Return the n values to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(" ".join(map(str, solve(data))) + "\n")


main()
