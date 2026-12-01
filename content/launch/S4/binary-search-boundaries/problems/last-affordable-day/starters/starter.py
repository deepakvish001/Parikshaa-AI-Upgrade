import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n prices, then the q budgets.
    # Return the text to print: for each budget, the last affordable day (or 0) on its own line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
