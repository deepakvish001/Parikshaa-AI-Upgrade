import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings: r, then for each row its
    # length and its items. Return the lines to print: new row j is item j of every row that has one.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
