import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Start with an empty list; for each student put x so it becomes the p-th (spots count from 1).
    # Return the roll numbers of the final line, from left to right.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    line = solve(data)
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
