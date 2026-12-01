import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n and the string of R and G.
    # Return the lines to print: the fewest cap changes, or -1, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
