import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the lines to print. A strip can hold 2 * 10^9 + 1 numbers: do not add them one by one.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
