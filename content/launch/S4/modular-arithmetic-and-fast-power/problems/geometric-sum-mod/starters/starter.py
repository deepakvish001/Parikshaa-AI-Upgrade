import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then r n for each
    # question. Return the text to print: (1 + r + r^2 + ... + r^n) mod 1000000007 for each
    # question, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
