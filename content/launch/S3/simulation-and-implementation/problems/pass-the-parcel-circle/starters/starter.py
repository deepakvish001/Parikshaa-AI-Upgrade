import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n - 1 steps.
    # Return the lines to print: the leaving order, then the last child.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
