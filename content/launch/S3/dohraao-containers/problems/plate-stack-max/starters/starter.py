import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the commands
    # ("+" and a weight, or "-"). Return 1 line per command: the heaviest plate or EMPTY.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
