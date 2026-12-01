import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, C, L0, then
    # n events (time, IN or OUT, litres). Return the lines to print: the level
    # after each event in time order, then the total spilled.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
