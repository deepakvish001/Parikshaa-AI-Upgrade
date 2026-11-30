import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Return the text to print (without the final newline).
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(solve(data) + "\n")


main()
