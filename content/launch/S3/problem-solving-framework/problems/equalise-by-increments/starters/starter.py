import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n star counts.
    # Return the lines to print: the fewest days and the final count, on 1 line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
