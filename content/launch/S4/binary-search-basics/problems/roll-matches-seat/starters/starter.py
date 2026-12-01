import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then a[1..n].
    # Return the line to print: the smallest seat i with a[i] = i, or -1.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
