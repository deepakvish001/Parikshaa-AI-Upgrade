import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n codes.
    # Return the lines to print: the new arrangement, then "WRAPPED" if it wrapped.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
