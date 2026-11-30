import sys


def solve(data):
    # TODO: data is every token of the input as a list of strings.
    # Return every order as 1 line (names joined by spaces), in dictionary order, then the count.
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
