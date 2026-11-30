import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Return the lines to print: every order as "a b", by day b, then by order number a.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
