import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n times a date
    # DD-MM-YYYY and a code. Return the lines "DD-MM-YYYY code", oldest first.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
