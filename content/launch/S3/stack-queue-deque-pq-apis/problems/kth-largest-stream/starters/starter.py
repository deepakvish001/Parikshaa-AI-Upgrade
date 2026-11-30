import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then n scores.
    # Return the lines to print, 1 per score: the k-th largest so far, or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
