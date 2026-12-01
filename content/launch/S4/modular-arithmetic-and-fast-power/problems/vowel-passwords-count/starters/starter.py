import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then n for each
    # question. Return the text to print: for each n, the number of n-letter passwords with at
    # least 1 vowel, mod 1000000007, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
