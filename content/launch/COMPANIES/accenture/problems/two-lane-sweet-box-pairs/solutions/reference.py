import sys


def count_pairs(n, k, qty, lane):
    # Return the number of pairs from different lanes whose sum is a multiple of k.
    every = {}
    own = {}
    pairs = 0
    for q, g in zip(qty, lane):
        r = q % k
        want = (k - r) % k
        pairs += every.get(want, 0) - own.get((g, want), 0)  # viz: order
        every[r] = every.get(r, 0) + 1
        own[g, r] = own.get((g, r), 0) + 1
    return pairs


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(count_pairs(n, k, d[2::2], d[3::2]))


main()
