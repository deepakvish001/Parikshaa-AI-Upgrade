import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # n is odd: sort the scores and take the one in the middle.
    # Return the lines to print: one line with the median.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
