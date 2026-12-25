import sys


HIDDEN = set()
LIMIT = 0
used = 0


def ask(items):
    global used
    used += 1
    if used > LIMIT:
        print("Too many questions")
        sys.exit(0)
    return sum(1 for v in items if v in HIDDEN) % 2


def find_torn(n):
    # Use ask(list) and return the two torn saris, smaller first.
    # TODO: your code here
    return 0, 0


def main():
    global LIMIT
    n, a, b = map(int, sys.stdin.read().split())
    HIDDEN.update((a, b))
    LIMIT = 2 * (n - 1).bit_length() - 1
    # solve and print
    pass


main()
