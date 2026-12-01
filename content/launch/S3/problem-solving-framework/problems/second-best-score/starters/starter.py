import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the n scores.
    # Return the lines to print: "NONE", or the second best score and its count.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
