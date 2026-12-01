import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: c and q, then q register lines
    # (b"A" t, or b"L" x t). Return the lines to print: 1 line per car, its second or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
