import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q pairs
    # (operation, value). Return 1 line for every closest: the nearest value, or NONE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
