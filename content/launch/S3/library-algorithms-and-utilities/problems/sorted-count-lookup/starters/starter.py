import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # The prices are sorted: see bisect_left and bisect_right. Return one count per query.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
