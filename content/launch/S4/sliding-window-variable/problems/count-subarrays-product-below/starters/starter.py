import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, K, then a[1..n].
    # Return the line to print: the number of blocks of cards in a row whose product is
    # strictly less than K.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
