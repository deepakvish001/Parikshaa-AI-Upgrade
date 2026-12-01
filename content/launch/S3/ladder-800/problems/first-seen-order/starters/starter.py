import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n and the n member numbers.
    # Return the lines to print: for each test k, then the members in order of their first can, then their counts (3 lines).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
