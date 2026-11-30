import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Return 2 lines: the total, then "largest first_position".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
