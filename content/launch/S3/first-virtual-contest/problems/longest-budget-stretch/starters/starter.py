import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each trip n, B and n sizes.
    # Return the lines to print: "L count" for each trip ("0 0" if no video fits).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
