import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n times
    # start, end, name. Return the names in schedule order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
