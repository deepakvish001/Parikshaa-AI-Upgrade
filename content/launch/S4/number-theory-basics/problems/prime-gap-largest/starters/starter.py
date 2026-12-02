import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q trip lengths.
    # Return the text to print: 1 line per query, "gap p r" or -1.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
