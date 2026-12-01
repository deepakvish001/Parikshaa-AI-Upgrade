import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n entries.
    # Return the lines to print: the n balances, then "best day". Debug: print(..., file=sys.stderr)
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
