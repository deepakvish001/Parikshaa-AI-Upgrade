import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, q, then the n rows
    # of the hall map (b'.' is free, b'#' is taken), then 4 numbers per block.
    # Return the text to print: the number of free seats of each block, one per line.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
