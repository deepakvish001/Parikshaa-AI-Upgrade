import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings: n, k, then n readings.
    # Return the lines to print: after each reading, the sum of the last k readings.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
