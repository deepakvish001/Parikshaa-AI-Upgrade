import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: s and b, then b batches (k, then k levels).
    # Return the lines to print: the total distance, then all the stops on 1 line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
