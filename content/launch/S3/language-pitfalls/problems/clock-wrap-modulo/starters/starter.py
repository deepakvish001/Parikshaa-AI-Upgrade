import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, then the n moves k.
    # Return the lines to print: the bay at the gate after each move.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
