import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test case
    # n and the 2n heights. Return the lines to print: the answer for each test case.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
