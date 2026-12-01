import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then n and m for each league.
    # Return the lines to print: the number of league matches, 1 line per league.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
