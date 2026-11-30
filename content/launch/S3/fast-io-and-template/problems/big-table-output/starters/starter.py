import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, the n sizes,
    # then the m prices. Return the n lines of the table as strings.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write("\n".join(solve(data)) + "\n")


main()
