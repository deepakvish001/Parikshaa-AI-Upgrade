import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then q pairs
    # (T, hh:mm) or (C, angle). Return 1 line per question: the angle exactly
    # (like 7.5 or 90), or the count.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
