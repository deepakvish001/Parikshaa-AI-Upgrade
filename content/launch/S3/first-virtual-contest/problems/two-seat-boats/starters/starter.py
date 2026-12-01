import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each day
    # n, S and the n powers. Return the lines to print: 1 answer for each day.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
