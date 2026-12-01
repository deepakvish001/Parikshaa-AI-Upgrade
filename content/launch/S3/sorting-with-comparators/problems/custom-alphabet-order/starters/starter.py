import sys


def solve(data):
    # TODO: data is every token of the input: the new alphabet, n, then n words.
    # Return the words in the new dictionary order (a prefix comes first).
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
