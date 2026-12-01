import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then n and d for each
    # test. Return the lines to print: "-1", or a line with k and a line with k weights.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
