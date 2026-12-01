import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: k, then the string
    # of k keys. Return the lines to print: the final text, or EMPTY.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
