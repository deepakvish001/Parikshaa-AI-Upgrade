import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, the start
    # r and c, n rows of the courtyard, then the command string. Return the lines
    # to print: the number of painted tiles, then the final "row col".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
