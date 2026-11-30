import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then the n days.
    # Return how many stretches of consecutive days add up to exactly k.
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(f"{solve(data)}\n")


main()
