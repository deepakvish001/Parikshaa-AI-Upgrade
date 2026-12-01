import random
import sys

rng = random.Random(505)  # a fixed seed, so every run is the same


def kth_key(a, k):
    # Quickselect: the k-th smallest key (k is 1-based) of the list a. A key is the pair
    # (distance, position), and Python compares pairs by distance first, then by position.
    # Random pivot v, three parts < v, == v, > v, keep only the part that holds the k-th smallest.
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less  # viz: left
        elif k <= len(less) + same:
            return v  # viz: found
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]  # viz: right


def closest_k(pos, h, k):
    # The k stalls nearest to home h, ordered by (distance, position).
    keys = []
    for p in pos:
        keys.append((abs(p - h), p))  # viz: key
        # Python ints never overflow, so a distance of 3 * 10^9 is fine.
    kth = kth_key(keys, k)
    # Every key smaller than the k-th smallest is chosen; then copies of the k-th itself
    # (equal keys are stalls at the same position) fill the k places.
    chosen = [x for x in keys if x < kth]
    chosen += [kth] * (k - len(chosen))
    chosen.sort()  # sort only these k, not all n
    return [p for _, p in chosen]  # viz: pick


def main():
    data = sys.stdin.buffer.read().split()
    n, h, k = int(data[0]), int(data[1]), int(data[2])
    pos = [int(x) for x in data[3:3 + n]]
    sys.stdout.write(" ".join(map(str, closest_k(pos, h, k))) + "\n")


main()
