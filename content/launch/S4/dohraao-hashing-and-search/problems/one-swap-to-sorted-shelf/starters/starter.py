import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then p[1..n].
    # Return the line to print: the 2 places to swap, "0 0" if the shelf is already in order, or "-1".
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
