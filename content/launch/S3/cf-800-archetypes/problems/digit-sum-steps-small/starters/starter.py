import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then t values of s.
    # Return the lines to print: the smallest locker code, or -1, 1 line per s.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
