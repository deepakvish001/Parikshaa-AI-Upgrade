import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Keep the values in a min-heap (see heapq). Return one line per pop: the smallest or EMPTY.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
