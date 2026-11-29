import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings: n, d, then n numbers.
    # Return the 3 lines to print: how many were removed, the list after removing, the list after doubling.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
