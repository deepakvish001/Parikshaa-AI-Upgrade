import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n and the code s.
    # Return the lines to print: per test, the smallest code after at most 1 swap.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
