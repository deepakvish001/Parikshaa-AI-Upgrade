import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write("\n".join(map(str, solve(data))) + "\n")


main()
