import sys


def solve(data):
    # TODO: data is every token of the input: n, q, the n stall values, then q pairs s k.
    # Return one answer per query, in order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
