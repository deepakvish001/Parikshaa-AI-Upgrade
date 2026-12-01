import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, then the n * m yields
    # row by row. Return the text to print: the total of each ring, outermost first, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
