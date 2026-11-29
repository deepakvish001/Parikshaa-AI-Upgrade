import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # A set keeps each id once. Return the lines to print: how many different ids there are.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
