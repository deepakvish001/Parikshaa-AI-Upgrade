import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q names.
    # Return, for each name, the 1-based position of the first letter that appears exactly once, or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
