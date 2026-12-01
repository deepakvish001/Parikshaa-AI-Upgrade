import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, q, k, the n "word points" pairs, then the q query words.
    # Return the lines to print: 1 per query, then the size and the top k words.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
