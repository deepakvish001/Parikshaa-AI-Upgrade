import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Pick a container that works at both ends. Return one line per ship / return, then the line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
