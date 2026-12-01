import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each recording
    # n and s. Return the lines to print: YES or NO for each recording.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
