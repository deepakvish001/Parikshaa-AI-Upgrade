import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each shipment
    # n and the n bundles (colour, count). Return the lines to print: pairs and extra socks.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
