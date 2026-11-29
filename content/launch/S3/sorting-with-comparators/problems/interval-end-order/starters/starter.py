import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n times l, r.
    # Return the window numbers in review order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    order = solve(data)
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
