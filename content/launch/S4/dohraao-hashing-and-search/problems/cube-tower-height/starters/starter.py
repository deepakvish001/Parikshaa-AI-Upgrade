import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q numbers N.
    # Return the text to print: the largest k with 1^3 + ... + k^3 <= N for each N, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
