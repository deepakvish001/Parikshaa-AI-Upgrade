import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, k, then the n needs.
    # Return the lines to print: 1 line with the people in the order they finish.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
