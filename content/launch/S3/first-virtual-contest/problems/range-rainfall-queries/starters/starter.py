import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, q, the n readings, then q pairs l r.
    # Return the lines to print: "total average" for each question.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
