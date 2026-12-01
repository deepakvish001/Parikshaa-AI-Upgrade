import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each garden
    # n, m and n rows of m digits. Return the lines to print: 1 count per garden.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
