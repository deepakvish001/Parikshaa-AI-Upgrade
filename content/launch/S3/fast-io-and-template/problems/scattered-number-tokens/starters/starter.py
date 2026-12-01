import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the n numbers.
    # Return the 2 lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write("\n".join(solve(data)) + "\n")


main()
