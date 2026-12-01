import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Keep the deck in a deque (left end = top). Return one line per draw, then the deck line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
