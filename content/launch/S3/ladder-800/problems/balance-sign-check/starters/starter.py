import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each notebook
    # n m r and the n changes. Return the lines to print: 1 count per notebook.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
