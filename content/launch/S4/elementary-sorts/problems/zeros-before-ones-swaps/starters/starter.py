import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the string of 0s and 1s.
    # Return the fewest swaps of neighbouring wagons that put every 0 before every 1.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
