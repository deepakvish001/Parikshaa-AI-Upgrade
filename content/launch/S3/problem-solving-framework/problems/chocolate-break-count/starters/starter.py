import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then for each box k and k pairs r c.
    # Return the lines to print: 1 line per box with the fewest and the most breaks.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
