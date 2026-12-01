import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n weights.
    # Return (weight of the last block or 0, number of rounds).
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    last, rounds = solve(data)
    sys.stdout.write(f"{last} {rounds}\n")


main()
