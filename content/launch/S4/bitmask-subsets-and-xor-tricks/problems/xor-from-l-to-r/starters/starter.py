import sys


def solve(data):
    # TODO: data is every token of the input: q, then q pairs l r (up to 10^18).
    # Return the lines to print: for each pair, l ^ (l + 1) ^ ... ^ r.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
