import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then a[1..n], then the q points.
    # Return the text to print: the position of the nearest stop to it (the smaller position on a tie), 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
