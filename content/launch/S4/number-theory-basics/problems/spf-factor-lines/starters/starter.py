import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then x_1..x_q.
    # Return the text to print: 1 line per x with its factorization "p1^e1 p2^e2 ...",
    # or "1" when x = 1.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
