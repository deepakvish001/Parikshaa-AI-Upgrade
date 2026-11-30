import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n pairs s e.
    # Return 2 lines: the number of rooms, then the room of each meeting in input order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
