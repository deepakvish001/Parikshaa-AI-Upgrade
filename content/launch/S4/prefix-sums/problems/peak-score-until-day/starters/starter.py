import sys


def solve(data):
    # TODO: data holds every token of the input as byte strings: n, q, the n daily points,
    # then q days r. Return one answer per question: the highest running total among days 1..r.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
