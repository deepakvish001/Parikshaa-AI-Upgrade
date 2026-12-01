import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: m, then for every list
    # its length L and its L sorted values. Return all values in non-decreasing order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    values = solve(data)
    sys.stdout.write(" ".join(map(str, values)) + "\n")


main()
