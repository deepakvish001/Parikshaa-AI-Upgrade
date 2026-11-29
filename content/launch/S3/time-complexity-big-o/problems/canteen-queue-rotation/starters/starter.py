import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Return the final queue as a list of values.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(" ".join(map(str, solve(data))) + "\n")


main()
