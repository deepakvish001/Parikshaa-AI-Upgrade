import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q pairs a b.
    # Return the text to print: for each pair, how many bits differ and the lowest differing bit (or -1).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
