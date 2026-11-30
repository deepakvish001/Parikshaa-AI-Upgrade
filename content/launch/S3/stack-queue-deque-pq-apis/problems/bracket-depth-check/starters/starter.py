import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: T, then T strings.
    # Return the lines to print, 1 per string: "NO", or "YES" and the depth.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
