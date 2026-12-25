import sys


def count_loads(n, w, f, limit, target):
    # Return how many sets have weight <= limit and fare >= target.
    half = n // 2
    left = subsets(w[:half], f[:half])
    right = subsets(w[half:], f[half:])
    left.sort(reverse=True)
    right.sort()
    fares = sorted({p for _, p in right})
    size = len(fares)
    tree = [0] * (size + 1)
    added = 0
    total = 0
    for weight, fare in left:
        room = limit - weight
        while added < len(right) and right[added][0] <= room:
            at = bisect.bisect_left(fares, right[added][1]) + 1
            while at <= size:
                tree[at] += 1
                at += at & -at
            added += 1
        at = bisect.bisect_right(fares, target - fare)
        low = 0
        while at:
            low += tree[at]
            at &= at - 1
        total += added - low  # viz: pair
    return total


def subsets(weights, fares):
    out = [(0, 0)]
    for x, y in zip(weights, fares):
        out += [(a + x, b + y) for a, b in out]
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, target = data[:3]
    w = data[3::2]
    f = data[4::2]
    print(count_loads(n, w, f, limit, target))


import bisect

main()
