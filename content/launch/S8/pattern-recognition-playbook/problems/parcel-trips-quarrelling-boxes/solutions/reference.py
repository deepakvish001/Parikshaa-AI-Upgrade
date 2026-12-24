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
    best = [0] * size
    for mask in range(1, size):
        low = mask & -mask
        others = mask ^ low
        sub = others
        trips = n
        while True:
            if good[sub | low] and best[others ^ sub] + 1 < trips:
                trips = best[others ^ sub] + 1
            if sub == 0:
                break
            sub = (sub - 1) & others
        best[mask] = trips  # viz: set
    return best[size - 1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, W = d[0], d[1]
    pairs = d[3 + n:]
    print(fewest_trips(W, d[3:3 + n], pairs[0::2], pairs[1::2]))


main()
