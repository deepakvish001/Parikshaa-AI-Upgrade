import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n amounts,
    # then q pairs x y. Return the lines to print: "total YES" or "total NO", 1 per query.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
