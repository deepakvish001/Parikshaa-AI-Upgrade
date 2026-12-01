import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: m, then for each shop
    # c and c prices. Return the lines to print: 1 line per shop, then the final price list.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
