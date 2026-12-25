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
    bits = (n - 1).bit_length()
    x = 0
    for j in range(bits):
        if ask([v for v in range(1, n + 1) if (v - 1) >> j & 1]):
            x |= 1 << j
    high = x.bit_length() - 1
    first = 0
    for j in range(bits):
        if j != high:
            half = [v for v in range(1, n + 1) if not (v - 1) >> high & 1 and (v - 1) >> j & 1]
            if ask(half):  # viz: bit
                first |= 1 << j
    return first + 1, (first ^ x) + 1


def main():
    global LIMIT
    n, a, b = map(int, sys.stdin.read().split())
    HIDDEN.update((a, b))
    LIMIT = 2 * (n - 1).bit_length() - 1
    print(*find_torn(n))


main()
