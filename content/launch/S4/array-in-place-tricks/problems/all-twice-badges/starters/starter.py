import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then c[1..n].
    # Return the line to print: the cards scanned twice in increasing order, or NONE.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
