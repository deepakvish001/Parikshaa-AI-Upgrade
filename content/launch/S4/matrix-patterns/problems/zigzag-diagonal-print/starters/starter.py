import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, then the n x m
    # token numbers row by row. Return the text to print: the diagonals i + j = 0 .. n + m - 2,
    # 1 per line, the even ones up-right and the odd ones down-left.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
