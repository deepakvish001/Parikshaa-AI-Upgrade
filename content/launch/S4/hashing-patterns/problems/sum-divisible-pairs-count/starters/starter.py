import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, k, then s[1..n].
    # Return the number of pairs i < j whose sum s[i] + s[j] is a multiple of k.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
