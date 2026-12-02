import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q triples x l r.
    # Return the text to print: for each query, x with bits l to r flipped.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
