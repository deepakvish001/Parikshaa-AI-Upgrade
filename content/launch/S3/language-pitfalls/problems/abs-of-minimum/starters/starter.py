import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the n readings.
    # Return the 1 line to print: position, reading, absolute value.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
