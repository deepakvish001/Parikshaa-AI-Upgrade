import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: the 7 plan values, q, then l and r for each question.
    # Return the lines to print: the total steps from day l to day r, 1 line per question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
