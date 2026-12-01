import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each board
    # the number and k. Return the lines to print: the fewest steps for each board.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
