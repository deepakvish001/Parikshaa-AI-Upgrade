import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then n values.
    # Return max - min of every window of k consecutive values, left to right.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write(" ".join(map(str, answers)) + "\n")


main()
