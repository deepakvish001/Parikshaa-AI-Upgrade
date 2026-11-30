import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n book ids.
    # Return the lines "c m", sorted by c: m different ids were issued exactly c times.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
