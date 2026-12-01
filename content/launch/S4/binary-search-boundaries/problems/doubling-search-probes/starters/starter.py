import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n card numbers, then the q asked
    # numbers. Return the text to print: for each asked number, the position (or -1) and the number of looks.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
