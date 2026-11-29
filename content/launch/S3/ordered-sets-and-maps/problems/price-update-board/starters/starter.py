import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q lines
    # ("set", id, price), ("cheapest") or ("priciest"). Return 1 line for every question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
