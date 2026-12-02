import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, r, k, then n times
    # id, rating, solved. Return the lines to print as 1 string ("none" if nothing fits).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
