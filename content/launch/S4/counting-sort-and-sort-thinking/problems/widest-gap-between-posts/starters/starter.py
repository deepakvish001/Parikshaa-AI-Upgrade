import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n positions.
    # Return the widest gap between 2 neighbouring posts (0 if there is only 1 post).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
