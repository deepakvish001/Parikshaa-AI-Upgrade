import sys


def solve(data):
    # TODO: data is every token of the input as a list of strings.
    # Save each (name, number) in a dict; a later entry replaces the old number.
    # Return the lines to print: for each query, the number or NOT FOUND.
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
