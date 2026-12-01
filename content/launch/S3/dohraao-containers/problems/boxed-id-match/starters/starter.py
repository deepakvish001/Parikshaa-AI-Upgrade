import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Return 1 line: the number of seats with the same id, then the number of ids of A found in B.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
