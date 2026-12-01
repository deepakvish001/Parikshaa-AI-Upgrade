import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then x and p for each test.
    # Return the lines to print: the sides "a b" with a <= b, or -1, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
