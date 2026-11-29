import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # For each wanted seat s, give the smallest free seat >= s (or NONE) and mark it taken.
    # Return the lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
