import sys


def solve(data):
    # TODO: data is every token of the input: n, the n readings, q, then q pairs l r.
    # Return the lines to print: for each question, the XOR of readings l..r and the XOR of the rest.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
