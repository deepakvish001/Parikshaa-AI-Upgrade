import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then a b m for each
    # question. Return the text to print: a * b mod m for each question, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
