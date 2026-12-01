import sys


def solve(data):
    # TODO: data is every token of the input: t, then the t words.
    # Return the lines to print: "blocks longest" for each word.
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
