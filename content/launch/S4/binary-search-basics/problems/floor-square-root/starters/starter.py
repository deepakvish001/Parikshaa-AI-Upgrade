import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q numbers x.
    # Return the text to print: the side of the biggest full square of diyas (the largest r with r * r <= x), 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
