import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n prices,
    # then q values of k. Return the k-th cheapest price for each question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
