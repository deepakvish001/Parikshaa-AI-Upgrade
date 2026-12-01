import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: g, y, r, q, then q arrival times.
    # Return the lines to print: how long each car waits, 1 line per car.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
