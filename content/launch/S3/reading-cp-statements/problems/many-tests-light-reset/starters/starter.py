import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each bus
    # n and n stop codes. Return the lines to print: "code count" for each bus.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
