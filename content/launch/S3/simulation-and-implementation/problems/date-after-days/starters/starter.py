import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then q lines D M Y d.
    # Return the lines to print: 1 line "D M Y Weekday" per question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
