import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then x1 y1 x2 y2 per segment.
    # Return the number of pairs of identical segments (a segment and its reverse are the same).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
