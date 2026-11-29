import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # On a tie, the student who came first is the topper.
    # Return the lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
