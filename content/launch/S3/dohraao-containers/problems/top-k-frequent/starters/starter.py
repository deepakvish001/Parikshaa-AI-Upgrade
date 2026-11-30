import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, k, then q lines,
    # each a tag or "?". Return 1 line per "?": the top k tags with counts, or EMPTY.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
