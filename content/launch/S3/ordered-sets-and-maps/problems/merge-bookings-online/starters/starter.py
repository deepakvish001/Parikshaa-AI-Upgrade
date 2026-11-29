import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then l and r for
    # each booking. Return a list of n strings "blocks total", 1 per booking.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write("\n".join(solve(data)) + "\n")


main()
