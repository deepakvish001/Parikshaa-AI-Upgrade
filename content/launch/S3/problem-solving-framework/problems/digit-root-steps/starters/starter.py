import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then the q numbers.
    # Return the lines to print: "steps digit" for each number.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
