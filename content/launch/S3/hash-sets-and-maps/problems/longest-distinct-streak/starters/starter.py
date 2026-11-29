import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n songs.
    # Return the length of the longest stretch with no repeated song and its first start
    # (1-based), as the string "length start".
    return "0 0"


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(f"{solve(data)}\n")


main()
