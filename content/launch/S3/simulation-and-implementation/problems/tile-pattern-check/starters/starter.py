import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, k, the n floor rows, then the k stencil rows.
    # Return the lines to print: the number of placements that fit.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
