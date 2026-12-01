import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n x n
    # tile codes row by row. Turn the pattern a quarter turn to the left and return the text
    # to print, 1 row per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
