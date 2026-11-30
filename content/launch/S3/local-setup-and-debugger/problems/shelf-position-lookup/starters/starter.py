import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n prices,
    # then the questions ("1 p" or "2 l r"). Return the lines to print: 1 per question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
