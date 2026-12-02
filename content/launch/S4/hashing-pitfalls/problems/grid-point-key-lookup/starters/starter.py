import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then the n points (x y),
    # then the q queries (x y). Return the text to print: YES or NO for each query, 1 per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
