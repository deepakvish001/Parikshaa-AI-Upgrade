import sys


def solve(data):
    # TODO: data is every word of the input: rows, cols, then rows grid lines, then m and the
    # command string. Return the lines to print: 1 line "row column bumps".
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
