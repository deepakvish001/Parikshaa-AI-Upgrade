import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q operations
    # ("add" name p time, or "next"). Return the lines to print, 1 per next: a name or IDLE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
