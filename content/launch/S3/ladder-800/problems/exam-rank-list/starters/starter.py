import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each list n
    # and n records "roll x y". Return the lines to print: the roll numbers in rank order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
