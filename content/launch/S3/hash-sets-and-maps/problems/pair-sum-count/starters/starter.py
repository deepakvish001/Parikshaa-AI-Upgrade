import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, K, then n entries.
    # Walk the entries once with a dict "value -> how many times seen so far".
    # Return the lines to print: the number of pairs i < j with a_i + a_j = K.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
