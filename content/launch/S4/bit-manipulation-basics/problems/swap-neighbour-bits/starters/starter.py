import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q masks x.
    # Return the text to print: each mask with bit 0 and bit 1 swapped, bit 2 and bit 3, and so on.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
