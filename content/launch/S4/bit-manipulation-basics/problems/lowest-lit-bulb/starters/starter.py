import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q states x.
    # Return the text to print: for each x, the value of its lowest 1 bit and that bit's index.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
