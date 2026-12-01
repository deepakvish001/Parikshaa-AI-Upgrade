import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n token
    # numbers, then q queries. Return the lines to print: the count, the list, then 1 per query.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
