import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q codes x.
    # Return the text to print: each code with its 32 bits in reverse order (bit i goes to bit 31 - i).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
