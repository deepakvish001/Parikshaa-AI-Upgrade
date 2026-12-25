import sys
from math import gcd


def ringing_seconds(T, start, period):
    sets = [(0, 1, -1)]
    total = 0
    for i, (s, p) in enumerate(zip(start, period)):
        fresh = []
        for first, step, sign in sets:
            if s > first:
                first += (s - first + step - 1) // step * step
            tries = 0
            while tries < p and first <= T and (first - s) % p != 0:
                first += step
                tries += 1
            if tries == p or first > T:
                continue
            both = min(step // gcd(step, p) * p, T + 1)
            total -= sign * ((T - first) // both + 1)  # viz: meet
            fresh.append((first, both, -sign))
        sets += fresh
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, T = data[0], data[1]
    print(ringing_seconds(T, data[2:2 + 2 * k:2], data[3:3 + 2 * k:2]))


main()
