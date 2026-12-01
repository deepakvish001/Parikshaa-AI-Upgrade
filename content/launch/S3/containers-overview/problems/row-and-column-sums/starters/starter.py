import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # The first 2 numbers are r (rows) and c (columns), then the cells row by row.
    # Return the 2 lines to print: the r row sums, then the c column sums.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
