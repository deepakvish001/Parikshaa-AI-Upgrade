import sys


def fewest_trips(W, w, x, y):
    n = len(w)
    hate = [0] * n
    for a, b in zip(x, y):
        hate[a - 1] |= 1 << (b - 1)
        hate[b - 1] |= 1 << (a - 1)
    size = 1 << n
    total = [0] * size
    good = [True] * size
    for mask in range(1, size):
        i = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        total[mask] = total[rest] + w[i]
        good[mask] = good[rest] and not hate[i] & rest and total[mask] <= W
    left = size - 1
    trips = 0
    while left:
        best, sub = 0, left
        while sub:
            if good[sub] and total[sub] > total[best]:
                best = sub
            sub = (sub - 1) & left
        left ^= best
        trips += 1
    return trips


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, W = d[0], d[1]
    pairs = d[3 + n:]
    print(fewest_trips(W, d[3:3 + n], pairs[0::2], pairs[1::2]))


main()
