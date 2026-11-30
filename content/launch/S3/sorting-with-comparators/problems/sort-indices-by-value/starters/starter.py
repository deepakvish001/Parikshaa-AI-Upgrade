import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n balances.
    # Return the account numbers (1 to n) from the lowest balance to the highest.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    order = solve(data)
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
