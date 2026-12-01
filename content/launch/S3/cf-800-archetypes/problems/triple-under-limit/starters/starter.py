import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: just n.
    # Return the lines to print: 1 line with the number of good triples a <= b <= c <= n.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
