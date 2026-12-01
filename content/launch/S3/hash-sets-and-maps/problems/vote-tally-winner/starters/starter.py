import sys


def solve(data):
    # TODO: data is every token of the input as a list of strings.
    # Count the votes with a dict, then pick: more votes first, smaller name on a tie.
    # Return the lines to print: "<name> <votes>".
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
