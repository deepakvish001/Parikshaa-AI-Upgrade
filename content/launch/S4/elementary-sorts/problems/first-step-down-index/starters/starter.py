import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then a[1..n].
    # Return the first 1-based i with a[i] > a[i + 1], or 0 if there is none.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
