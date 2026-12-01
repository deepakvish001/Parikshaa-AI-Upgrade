import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, q, the n rows, the commands.
    # Return the lines to print: the rows of the board after all the turns.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
