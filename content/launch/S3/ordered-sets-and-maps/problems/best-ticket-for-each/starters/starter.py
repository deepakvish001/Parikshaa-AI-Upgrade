import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, then n pairs
    # (price, seats) and m pairs (budget, size). Return the m answers in the order the
    # families wrote: a room number or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
