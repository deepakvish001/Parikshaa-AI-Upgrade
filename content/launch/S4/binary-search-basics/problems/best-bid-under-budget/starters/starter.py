import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n prices, then the q purses.
    # For each purse, find the largest price <= purse (or -1); return the answers, one per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
