import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings: n, h, then value next for each card.
    # Return the values in the order the hunt visits them. Use a loop, not recursion.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    values = solve(data)
    sys.stdout.write(" ".join(map(str, values)) + "\n")


main()
