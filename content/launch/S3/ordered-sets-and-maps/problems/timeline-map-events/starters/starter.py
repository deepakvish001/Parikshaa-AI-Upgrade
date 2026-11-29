import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n pairs
    # (minute, change), then q minutes. Return the lines to print: "peak minute", then 1 per question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
