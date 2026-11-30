import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, W, then n times.
    # Return the lines to print, 1 count per call.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
