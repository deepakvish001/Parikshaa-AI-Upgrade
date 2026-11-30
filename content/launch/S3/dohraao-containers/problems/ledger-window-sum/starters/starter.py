import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, k, then the q
    # commands (pay x, undo, total). Return 1 line for every total: the sum on the screen.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
