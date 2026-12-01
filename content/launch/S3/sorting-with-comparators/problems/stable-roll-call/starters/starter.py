import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then name and class n times.
    # Sort by class only, keeping the input order inside a class (Python's sort is stable).
    # Return the lines to print: "name class" for each child.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
