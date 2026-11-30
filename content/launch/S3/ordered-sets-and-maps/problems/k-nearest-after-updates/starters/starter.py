import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q lines
    # (insert v, erase v, near x k). Return a list with 1 string per near line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write("\n".join(solve(data)) + "\n")


main()
