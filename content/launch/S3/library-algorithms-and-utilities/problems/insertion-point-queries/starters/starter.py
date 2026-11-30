import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n sorted
    # scores, then the q values x. Return the lines to print: "p YES" or "p NO" for each x.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
