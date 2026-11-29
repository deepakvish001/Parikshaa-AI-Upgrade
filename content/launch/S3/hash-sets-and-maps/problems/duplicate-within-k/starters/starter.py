import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then n pass numbers.
    # Return the lines to print: "YES" and "i j", or just "NO".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
