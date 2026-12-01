import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, then the n rows.
    # Return the n rows of the board after every pebble has fallen.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
