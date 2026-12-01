import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n and n codes.
    # Return the lines to print: k, then the k block lengths, for each test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
