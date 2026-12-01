import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, C, then d and u for each stop.
    # Return the 2 lines to print: the people left waiting at each stop, then the peak load.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
