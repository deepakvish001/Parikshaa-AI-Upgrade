import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n, x and n prices.
    # Return the lines to print: per test, any i < j with a_i + a_j = x, or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
