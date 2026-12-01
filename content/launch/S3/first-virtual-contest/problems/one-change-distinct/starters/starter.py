import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each tray
    # n, m and the n designs. Return the lines to print: 1 answer for each tray.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
