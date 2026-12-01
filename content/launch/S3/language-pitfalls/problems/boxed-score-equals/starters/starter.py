import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n pairs
    # (name, points) for server A, then n pairs for server B.
    # Return 1 line: the 3 counts separated by spaces.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
