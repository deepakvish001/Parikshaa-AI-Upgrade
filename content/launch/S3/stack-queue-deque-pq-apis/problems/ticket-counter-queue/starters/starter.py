import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Keep the waiting names in a queue. Return one line per serve (a name or NOBODY) and per size.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
