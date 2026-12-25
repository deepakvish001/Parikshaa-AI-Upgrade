import sys


def frame_turns(s, k):
    # s is a string of 0 and 1. Return the places (from 1) of a smallest set of turns, or None if impossible.
    n = len(s)
    bit = [int(ch) for ch in s]
    places, row = [], bit[:]
    for i in range(n - k + 1):
        if row[i]:
            places.append(i + 1)
            for u in range(k):
                row[i + u] ^= 1
    return None if any(row) else places
    g, b = n, k
    while b:
        g, b = b, g % b
    size = n // g
    x = [0] * n
    for r in range(g):
        j, value = r, 0
        for _ in range(size):
            x[j] = value
            j = (j + k) % n
            value ^= bit[j] ^ bit[j - 1]  # viz: walk
        if value:
            return None
    parity = bit[0]
    for u in range(k):
        parity ^= x[-u % n]
    odd = (k // g) % 2
    if not odd and parity:
        return None
    ones = [0] * g
    for i in range(n):
        ones[i % g] += x[i]
    flip = [0] * g
    for r in range(g):
        flip[r] = 1 if 2 * ones[r] > size else 0  # viz: pick
    if odd and sum(flip) % 2 != parity:
        r = min(range(g), key=lambda c: abs(size - 2 * ones[c]))
        flip[r] ^= 1
    return [i + 1 for i in range(n) if x[i] ^ flip[i % g]]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, s = int(data[at + 1]), data[at + 2]
        at += 3
        places = frame_turns(s, k)
        print(-1 if places is None else " ".join(map(str, [len(places)] + places)))


main()
