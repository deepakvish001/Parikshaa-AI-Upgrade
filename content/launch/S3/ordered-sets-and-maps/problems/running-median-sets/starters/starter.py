import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q lines
    # ("add x", "remove x" or "median"). Return the lines to print, 1 for every median:
    # the lower median of the book, or "EMPTY".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
