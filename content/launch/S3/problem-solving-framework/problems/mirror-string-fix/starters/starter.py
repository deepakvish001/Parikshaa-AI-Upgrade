import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the string.
    # Return the lines to print: the number of changes, then the palindrome.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
