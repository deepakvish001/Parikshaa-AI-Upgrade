import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the operations
    # (pf x, pb x, get i, of, ob). Return the answers to the gets, in order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
