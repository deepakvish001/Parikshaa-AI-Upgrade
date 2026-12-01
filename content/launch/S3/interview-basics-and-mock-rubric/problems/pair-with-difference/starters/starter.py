import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, k, then n balances.
    # Return the lines to print: the number of pairs i < j with |a_i - a_j| = k.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
