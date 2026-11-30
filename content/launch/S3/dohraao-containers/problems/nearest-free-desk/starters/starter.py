import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then q pairs
    # (command, desk). Return 1 line for every near: the nearest free desk, or NONE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
