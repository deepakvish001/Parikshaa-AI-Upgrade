import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n profits,
    # then l and r for each question. Return the lines to print: 2 days per question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
