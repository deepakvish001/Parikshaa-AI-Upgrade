import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Return 1 line per sheet: how many readings are bigger than the reading just before them.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
