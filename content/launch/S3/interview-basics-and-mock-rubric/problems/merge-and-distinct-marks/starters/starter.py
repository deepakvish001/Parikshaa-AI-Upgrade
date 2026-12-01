import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, n scores, m, m scores.
    # Return the lines to print: the merged line, then the distinct line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
