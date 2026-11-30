import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then n codes.
    # Return the number of different codes in every window of k codes, left to right.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write(" ".join(map(str, answers)) + "\n")


main()
