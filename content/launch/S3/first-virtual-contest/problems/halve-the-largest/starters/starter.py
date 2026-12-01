import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each cart n, k and n prices.
    # Return the lines to print: the total after all k coupons, 1 line per cart.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
