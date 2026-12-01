import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then a[1..n].
    # Return the line to print: "l r" for the shortest window to sort, or "0 0".
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
