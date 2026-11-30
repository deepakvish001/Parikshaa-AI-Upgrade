import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # collections.deque has appendleft, append, popleft and pop, all O(1).
    # Return the lines to print (one per 'of' or 'ob').
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
