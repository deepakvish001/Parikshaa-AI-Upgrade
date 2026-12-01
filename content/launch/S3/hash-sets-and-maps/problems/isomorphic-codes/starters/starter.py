import sys


def solve(data):
    # TODO: data is every token of the input as a list of strings: q, then q pairs s t.
    # Return 1 line per pair: YES or NO. 1 map from s to t is not enough.
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
