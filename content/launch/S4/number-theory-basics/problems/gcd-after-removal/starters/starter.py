import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then a[1..n].
    # Return the text to print: line 1 has, for every i, the gcd of all numbers except a[i];
    # line 2 has the best i to remove and that gcd.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
