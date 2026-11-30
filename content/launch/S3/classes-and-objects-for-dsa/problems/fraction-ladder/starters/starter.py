import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the tanker numbers in ladder order. Compare a / b and c / d without dividing.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    order = solve(data)
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
