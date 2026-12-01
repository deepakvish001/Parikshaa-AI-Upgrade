import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each question
    # w, a and b. Return the lines to print: the fewest steps for each question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
