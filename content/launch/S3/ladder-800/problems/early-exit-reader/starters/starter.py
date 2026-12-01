import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each student
    # n, p and the n marks. Return 1 line per student: a position or 0.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
