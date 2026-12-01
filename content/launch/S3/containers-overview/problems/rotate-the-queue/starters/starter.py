import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Only (sum of all k) mod n moves matter. collections.deque has popleft() and append().
    # Return the lines to print (one line: the names, front to back).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
