import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Sort the n words by length; words of the same length go in dictionary order.
    # Return the lines to print: one line with the words separated by spaces.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
