import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, k, then the
    # n * m plot values row by row. Return the line to print: the largest total of a k x k
    # square, then its top-left row and column.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
