import sys


def solve(n, k):
    # TODO: children 1..n sit in a circle; every k-th child counted leaves.
    # Return the children in the order they leave. collections.deque fits the circle.
    return []


def main():
    n, k = map(int, sys.stdin.buffer.read().split())
    order = solve(n, k)
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
