import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Keep the log in a list: add at the end, undo removes from the end, last reads the end.
    # Return the lines to print (one per 'last').
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
