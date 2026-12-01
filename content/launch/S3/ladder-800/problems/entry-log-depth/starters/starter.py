import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each log n and the string of + and -.
    # Return the lines to print: the fewest people at the start and the largest crowd, 1 line per log.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
