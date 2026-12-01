import random
import sys

sys.setrecursionlimit(10000)

SHIFT = 1 << 17  # van numbers are below 2^17, so a key keeps the distance and the van apart
rng = random.Random(7)


def select_kth(keys, k):
    # Return the k-th smallest key (k counts from 1). The keys are all different.
    pivot = keys[rng.randrange(len(keys))]
    low = [v for v in keys if v < pivot]
    smaller = len(low)  # viz: split
    if k <= smaller:
        return select_kth(low, k)
    if k == smaller + 1:
        return pivot  # viz: found
    high = [v for v in keys if v > pivot]
    return select_kth(high, k - smaller - 1)


def call_vans(p, x, k):
    keys = []
    for i in range(len(p)):
        d = abs(p[i] - x)
        key = d * SHIFT + i  # viz: key
        keys.append(key)
    kth = select_kth(keys, k)
    van = kth % SHIFT + 1
    # The k nearest vans are exactly the keys up to kth.
    total = sum(v // SHIFT for v in keys if v <= kth)
    return van, total


def main():
    data = sys.stdin.buffer.read().split()
    n, k, x = int(data[0]), int(data[1]), int(data[2])
    p = [int(v) for v in data[3:3 + n]]
    van, total = call_vans(p, x, k)
    print(van, total)


main()
