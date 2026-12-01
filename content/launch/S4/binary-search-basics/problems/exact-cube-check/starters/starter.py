import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q numbers x.
    # Return the text to print: its integer cube root if x is a perfect cube, else NO, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
