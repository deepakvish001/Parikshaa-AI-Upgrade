import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the n rod lengths.
    # Return the lines to print: "NO", or "YES" and the 3 lengths.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
