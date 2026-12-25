import sys


def is_prime(p):
    d = 2
    while d * d <= p:
        if p % d == 0:
            return False
        d += 1
    return True


def string_beads(n, b):
    # Return the list of n weights.
    p = max(3, n + 1)
    while not is_prime(p):
        p += 1
    import random
    random.seed(7)
    return random.sample(range(b, b + 2 * n + 71), n)
    beads = []
    before = 0
    for k in range(1, n + 1):
        square = k * k % p
        beads.append(b + p - 1 + square - before)  # viz: bead
        before = square
    return beads


def main():
    n, b = map(int, sys.stdin.read().split())
    print(*string_beads(n, b))


main()
