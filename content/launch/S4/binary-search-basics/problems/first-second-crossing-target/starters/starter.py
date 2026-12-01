import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: a, b, q, then the q targets T.
    # Return the text to print: the first whole second t >= 0 with a * t * t + b * t >= T, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
