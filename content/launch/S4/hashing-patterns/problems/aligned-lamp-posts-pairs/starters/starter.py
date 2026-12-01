import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then x y for each post.
    # Return the number of pairs on 1 straight line (same x or same y) that are not the same spot.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
