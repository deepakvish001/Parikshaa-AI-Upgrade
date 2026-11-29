import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n numbers.
    # Return the numbers in order of digit sum (small first), then value (small first).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    values = solve(data)
    sys.stdout.write(" ".join(map(str, values)) + "\n")


main()
