import sys


def solve(data):
    # TODO: data holds every token of the input as byte strings: n, q, the n readings,
    # then q triples l r k. Return one line per query: YES or NO.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
