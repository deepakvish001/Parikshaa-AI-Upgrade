import sys


def solve(data):
    # TODO: data is every token of the input: q, then q masks m.
    # Return the lines to print: for each mask, the count of its submasks on 1 line, then
    # every submask in decreasing order (ending with 0) on the next line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
