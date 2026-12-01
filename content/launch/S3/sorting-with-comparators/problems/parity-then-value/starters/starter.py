import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n numbers.
    # Return the numbers in the new order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    vals = solve(data)
    sys.stdout.write(" ".join(map(str, vals)) + "\n")


main()
