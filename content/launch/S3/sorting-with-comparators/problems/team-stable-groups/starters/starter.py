import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n times
    # name, team, rating. Return the names in the order of the list.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
