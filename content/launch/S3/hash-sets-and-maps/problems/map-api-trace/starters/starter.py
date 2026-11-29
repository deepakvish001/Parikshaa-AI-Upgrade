import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the operations.
    # Return 1 line for every get, del, inc and size. Read the map without adding keys.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
