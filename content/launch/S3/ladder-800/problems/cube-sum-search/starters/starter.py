import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then the t numbers x.
    # Return the lines to print: the count of pairs a <= b for each x.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
