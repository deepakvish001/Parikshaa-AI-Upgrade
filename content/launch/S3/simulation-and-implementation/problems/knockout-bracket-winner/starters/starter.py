import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: k, then 2^k strengths.
    # Return the lines to print: the champion and his strength, then 1 line per round.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
