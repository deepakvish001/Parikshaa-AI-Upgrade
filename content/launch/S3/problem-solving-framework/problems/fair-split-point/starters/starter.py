import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n daily results.
    # Return the lines to print: the smallest gap and the first k, on 1 line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
