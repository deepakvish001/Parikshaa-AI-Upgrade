import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then a[1..n].
    # Return the line to print: the first loss of every window of k entries (0 if none).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
