import sys
from math import gcd


def holders(n, a):
    # n scouts in a circle, a is the card. Return how many scouts ever hold the baton.
    total = sum(a) % n
    g = gcd(total, n)
    seen = set()
    at = 0
    for i, throw in enumerate(a):
        seen.add(at % g)  # viz: mark
        at += throw
    count = 0
    for _ in range(n // g):
        count += len(seen)
    return count


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2:]]
    print(holders(n, a))


main()
