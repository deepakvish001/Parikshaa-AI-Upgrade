import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # An Account class with deposit() and withdraw() is a good start.
    # Return the 2 lines to print: the final balances, then the number of rejected withdrawals.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
